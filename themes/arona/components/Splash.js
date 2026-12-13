'use client'

import { siteConfig } from '@/lib/config'
import { useRouter } from 'next/router'
import { useEffect, useRef } from 'react'
import CONFIG from '../config'
import * as BAMotionNS from '../lib/ba-motion'

// UMD 模块在 webpack 下 default 可能是 api 本身或 {default:api}，做兼容解析
const BAMotion =
  BAMotionNS && (BAMotionNS.play ? BAMotionNS : BAMotionNS.default) &&
  typeof (BAMotionNS.play ? BAMotionNS : BAMotionNS.default).play === 'function'
    ? BAMotionNS.play ? BAMotionNS : BAMotionNS.default
    : null

/**
 * 开屏加载动画（复刻 Endless647 Splash.astro）
 * 三角形矩阵 + 中央 LED 圆圈呼吸。动画先立住当加载遮罩，等页面 ready
 * （资源 + 字体加载完）再淡出，避免「动画播完页面还没好」的卡顿感。
 * 最小展示 0.9~1.2s 保证动画播完一轮；最大 4.5s 兜底防止资源卡死。
 *
 * 播放场景（各自用 sessionStorage 去重）：
 *  1. 首次访问站点      —— arona-splash-shown（每会话一次，含 2.5s 慢网刹车）
 *  2. URL theme 参数变化 —— arona-splash-theme-<value>（切主题时）
 *  3. 返回首页          —— arona-splash-home
 *  4. 首次进入文章页    —— arona-splash-post-<path>（每篇一次）
 *
 * 样式里 .arona-splash 默认 display:none，只有挂上 .arona-splash-on 才显示，
 * 所以开屏层在 JS 执行前不可见，不会盖住 SSR 内容；重播靠移除/重挂该 class 实现。
 */
const TRIANGLES = [
  'M606 -123L1061 666H151L606 -123Z',
  'M190.15 144L67.3 -68.94L313 -68.94L190.15 144Z',
  'M1424.17 339L1249.35 35.97L1599 35.97L1424.17 339Z',
  'M-96.7 513.333L-216.4 305.853H23L-96.7 513.333Z',
  'M502.825 603.83L391 410L614.65 410L502.825 603.83Z',
  'M1228.45 648.333L1048.9 337.113L1408 337.113L1228.45 648.333Z',
  'M246.375 925.667L96.75 666.317H396L246.375 925.667Z',
  'M606.375 1048.45L504 871L708.75 871L606.375 1048.45Z',
  'M1376.5 960L1219 687H1534L1376.5 960Z',
  'M365.395 170L503.791 409.885H227L365.395 170Z',
  'M1049.36 337L1198.71 595.886H900L1049.36 337Z',
  'M1248.81 36L1340.61 195.132H1157L1248.81 36Z',
  'M503.99 680.333L614.981 872.716H393L503.99 680.333Z',
  'M870.433 698.333L997.866 919.218H743L870.433 698.333Z',
  'M1419.1 487L1534.2 686.508H1304L1419.1 487Z',
  'M312.914 809L445.828 1039.38H180L312.914 809Z',
  'M1225.51 1053.67L1368.01 1300.68H1083L1225.51 1053.67Z',
  'M1550.51 792L1693.01 1039.01H1408L1550.51 792Z'
]

/* 模块级：跨路由、跨组件挂载记住上一次的路径与 theme 参数。
   不能放进组件内——路由切换时不同 Layout 可能让 Splash 重新挂载，
   组件内的 state/ref 会被重置，就读不到「从哪来」。 */
let lastPath = typeof window !== 'undefined' ? window.location.pathname : '/'
let lastTheme =
  typeof window !== 'undefined'
    ? new URLSearchParams(window.location.search).get('theme')
    : null

/* 这些前缀是列表/功能页，不算「文章页」 */
const NON_POST_PATH = /^\/(category|tag|search|archive|about|page)(\/|$)/i

/* 模块级播放状态机：跨 effect 重挂载共享全部播放状态。
   血泪教训：React 18 StrictMode / 路由切换会让 useEffect 执行两轮。
   以前 playing / timers 全是 effect 内的局部变量，且 seen 标记在 play() 之前就写：
   ① 第二轮挂载看到 seen=true 直接走 else 把刚加上的 .arona-splash-on 用
      display:none 关掉（实测首帧只闪 73ms 就消失）；
   ② 即便不关，第一轮的 cleanup 也会 clearTimeout 把正在播的动画定时器清掉，
      导致动画永远不淡出。
   这就是用户「入场动画几乎没见过」的真正原因。
   修复：所有播放状态放模块级单例，effect 的 cleanup 只解绑路由监听，
   绝不碰播放状态；seen 标记延迟到淡出完成后才写。 */
const splashState = {
  playing: false,
  finished: false,
  showTimer: null,
  fadeTimer: null,
  fallbackTimer: null,
  readyCheckTimer: null,
  baAnim: null,
  baReadyTimer: null
}

const Splash = () => {
  const ref = useRef(null)
  const canvasRef = useRef(null)
  const router = useRouter()

  useEffect(() => {
    const splash = ref.current
    if (!splash) return undefined

    const ON_THEME = siteConfig('ARONA_SPLASH_ON_THEME', true, CONFIG)
    const ON_POST = siteConfig('ARONA_SPLASH_ON_POST', true, CONFIG)
    const ON_HOME = siteConfig('ARONA_SPLASH_ON_HOME', true, CONFIG)

    /* 播放状态全部走模块级 splashState（见文件顶部注释），保证 effect
       重挂载时播放不中断。这里不再声明任何局部 timer / playing。 */

    const done = key => {
      try {
        sessionStorage.setItem(key, '1')
      } catch (e) {
        /* ignore */
      }
    }
    const seen = key => {
      try {
        return !!sessionStorage.getItem(key)
      } catch (e) {
        return false
      }
    }

    const preventScroll = e => e.preventDefault()

    /* 页面是否加载就绪：文档 complete 且字体已加载完（字体没 API 视为就绪）。
       字体没加载完就淡出，正文会先显示回退字体再突然换字体，闪一下。 */
    const isPageReady = () => {
      // Next.js 页面常因长连接/延迟图片永远停在 interactive，等 complete
      // 会把开屏一直吊到兜底超时（实测幕板卡 4.8s 才揭开）。
      // interactive + 字体已加载即可视为可交互，动画按时自然播完。
      if (document.readyState === 'loading') return false
      return !document.fonts || document.fonts.status === 'loaded'
    }

    /* 播放一次开屏；正在播放时忽略重入（多个场景同时命中只播一次）。
       doneKey：播放真正结束后才写的 sessionStorage 键 —— 绝不能在 play()
       之前写，否则 effect 重挂载的第二轮看到标记会把正在播的动画关掉。
       改成加载遮罩：先立住，最小展示后轮询 ready，页面好了才淡出；
       4.5s 兜底强制淡出，避免某张图 / 字体卡死时把用户一直挡在外面。 */
    const playSvg = doneKey => {
      if (splashState.playing) return
      splashState.playing = true
      splashState.finished = false

      /* 清掉可能残留的内联 display:none（上一轮挂载的 else 分支写过），
         否则 CSS 的 .arona-splash-on{display:flex} 会被内联样式盖住。 */
      splash.style.display = ''
      splash.style.opacity = ''
      splash.classList.add('arona-splash-on')

      document.documentElement.classList.add('arona-splash-loading')
      document.documentElement.style.overflow = 'hidden'
      document.body.style.overflow = 'hidden'
      window.addEventListener('wheel', preventScroll, { passive: false })
      window.addEventListener('touchmove', preventScroll, { passive: false })

      let minPassed = false

      const clearTimers = () => {
        clearTimeout(splashState.showTimer)
        clearTimeout(splashState.fallbackTimer)
        clearInterval(splashState.readyCheckTimer)
        window.removeEventListener('wheel', preventScroll)
        window.removeEventListener('touchmove', preventScroll)
      }

      const fadeOut = () => {
        if (splashState.finished) return
        splashState.finished = true
        clearTimers()
        splash.style.opacity = '0'
        splashState.fadeTimer = setTimeout(() => {
          splash.classList.remove('arona-splash-on')
          splash.style.display = 'none'
          document.documentElement.classList.remove('arona-splash-loading')
          document.documentElement.style.overflow = ''
          document.body.style.overflow = ''
          splashState.playing = false
          if (doneKey) done(doneKey) // 播完才写去重标记
          /* 通知欢迎框可以播加载飞入动画了（复刻 blog 子站：Splash 消失后
             Banner 才做 fade-blur-in）。欢迎框监听此事件给自身加 fly-in class。 */
          window.dispatchEvent(new Event('arona:splash-done'))
        }, 500)
      }

      const minShow = 900 + Math.floor(Math.random() * 300) // 0.9~1.2s
      splashState.showTimer = setTimeout(() => {
        minPassed = true
        if (isPageReady()) fadeOut() // 页面恰好已就绪，立即走
      }, minShow)

      // 最小展示过后轮询就绪信号，页面加载完才淡出
      splashState.readyCheckTimer = setInterval(() => {
        if (minPassed && isPageReady()) fadeOut()
      }, 120)

      // 兜底：最多挡 4.5s，防止资源卡死
      splashState.fallbackTimer = setTimeout(fadeOut, 4500)
    }

    /* ---- BA-Motion 开屏（第二套皮肤）----
       碎片三角收拢 → 满屏徽记幕板（此时 onCovered 暂停）→ 沿中线压扁揭开。
       复用 splashState 状态机 / 去重 / 慢网刹车 / 飞入事件，与 SVG 皮肤共用一套收尾。 */
    const playBA = (doneKey, timeline) => {
      if (splashState.playing) return
      // BA 库不可用（如打包差异）时回落到 SVG 皮肤，保证开屏永远有
      if (!BAMotion || !canvasRef.current) {
        playSvg(doneKey)
        return
      }
      splashState.playing = true
      splashState.finished = false

      const canvas = canvasRef.current
      splash.style.display = ''
      splash.style.opacity = ''
      splash.classList.add('arona-splash-on')
      splash.classList.add('arona-splash-ba') // 显示 canvas、隐藏 SVG
      document.documentElement.classList.add('arona-splash-loading')
      document.documentElement.style.overflow = 'hidden'
      document.body.style.overflow = 'hidden'
      window.addEventListener('wheel', preventScroll, { passive: false })
      window.addEventListener('touchmove', preventScroll, { passive: false })

      const clearTimers = () => {
        clearTimeout(splashState.fallbackTimer)
        clearTimeout(splashState.baReadyTimer)
        window.removeEventListener('wheel', preventScroll)
        window.removeEventListener('touchmove', preventScroll)
      }

      const finishBA = () => {
        if (splashState.finished) return
        splashState.finished = true
        try { splashState.baAnim && splashState.baAnim.cancel() } catch (e) {}
        clearTimers()
        splash.style.opacity = '0'
        splashState.fadeTimer = setTimeout(() => {
          splash.classList.remove('arona-splash-on')
          splash.classList.remove('arona-splash-ba')
          splash.style.display = 'none'
          document.documentElement.classList.remove('arona-splash-loading')
          document.documentElement.style.overflow = ''
          document.body.style.overflow = ''
          splashState.playing = false
          if (doneKey) done(doneKey)
          window.dispatchEvent(new Event('arona:splash-done'))
        }, 200)
      }

      // canvas 按设备像素比适配，fit:cover 铺满任意视口
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const fitCanvas = () => {
        const w = splash.clientWidth || window.innerWidth
        const h = splash.clientHeight || window.innerHeight
        canvas.width = Math.round(w * dpr)
        canvas.height = Math.round(h * dpr)
        canvas.style.width = w + 'px'
        canvas.style.height = h + 'px'
      }
      fitCanvas()

      // 流畅优先：speed 1.6 加速动画本体（covered 0.57s→0.35s、揭开段 0.38s→0.24s）；
      // 幕板停留 350~500ms；另设 800ms 硬上限——字体/资源慢时也不把开屏一直吊在幕板态。
      const SPLASH_SPEED = 1.6
      const minShow = 350 + Math.floor(Math.random() * 150)
      const COVER_CAP = 800

      try {
        splashState.baAnim = BAMotion.play(canvas.getContext('2d'), timeline || 'arona', {
          fit: 'cover',
          speed: SPLASH_SPEED,
          onCovered: () => new Promise(res => {
            // 页面就绪即揭幕；但最多在幕板态停 COVER_CAP，避免字体慢时干等
            const coveredAt = performance.now()
            const wait = () => {
              if (isPageReady() || performance.now() - coveredAt >= COVER_CAP) res()
              else splashState.baReadyTimer = setTimeout(wait, 80)
            }
            splashState.baReadyTimer = setTimeout(wait, minShow)
          })
        })
        splashState.baAnim.finished.then(finishBA).catch(finishBA)
      } catch (e) {
        finishBA()
      }

      // 兜底：最多挡 3s，防止 canvas 动画卡死
      splashState.fallbackTimer = setTimeout(finishBA, 3000)
    }

    /* 皮肤分发器：按 config 选 SVG 或 BA，BA 库不可用时自动回落 SVG */
    const play = (doneKey, styleOverride) => {
      const STYLE = styleOverride || siteConfig('ARONA_SPLASH_STYLE', 'arona', CONFIG)
      if (STYLE === 'ba' || STYLE === 'plana') {
        playBA(doneKey, STYLE === 'plana' ? 'plana' : 'arona')
      } else {
        playSvg(doneKey)
      }
    }

    /* ---- 场景 1：首次访问（每会话一次 + 慢网刹车）----
       不要在 play() 之前写标记： effect 重挂载的第二轮若看到标记，会走
       else 分支把正在播的动画关掉（实测只闪 73ms）。标记交给 play 在播完时写。
       且 else 分支先检查全局播放锁——正在播就别动它。 */
    if (!seen('arona-splash-shown') && !splashState.playing) {
      if (typeof performance !== 'undefined' && performance.now() > 2500) {
        // 慢网：JS 太晚才到，SSR 内容已显示，此时盖开屏反而白挡用户
        done('arona-splash-shown')
        splash.style.display = 'none'
      } else {
        play('arona-splash-shown')
      }
    } else if (!splashState.playing) {
      splash.style.display = 'none'
    }

    /* ---- 场景 2/3/4：路由变化 ---- */
    const onRoute = url => {
      const u = new URL(url, window.location.origin)
      const path = u.pathname
      const theme = u.searchParams.get('theme')
      const from = lastPath
      lastPath = path

      // 场景 2：URL 的 theme 参数变化（切换博客主题）
      if (ON_THEME && theme && theme !== lastTheme && !seen('arona-splash-theme-' + theme)) {
        lastTheme = theme
        play('arona-splash-theme-' + theme)
        return
      }
      lastTheme = theme

      // 场景 3：返回首页（从非首页进入首页）
      if (ON_HOME && path === '/' && from !== '/' && !seen('arona-splash-home')) {
        play('arona-splash-home')
        return
      }

      // 场景 4：首次进入某篇文章页
      if (
        ON_POST &&
        path !== '/' &&
        !NON_POST_PATH.test(path) &&
        !seen('arona-splash-post-' + path)
      ) {
        play('arona-splash-post-' + path)
      }
    }

    router?.events?.on('routeChangeComplete', onRoute)

    /* cleanup 只解绑路由监听，绝不碰 splashState 的 timer / playing。
       effect 在 StrictMode 下会挂载→卸载→再挂载：若这里清掉 timer，
       第一次 play() 的动画定时器被清、再也不会淡出（永久卡住）。
       播放状态交给 fadeOut 自己收尾，跨重挂载连续。 */
    return () => {
      router?.events?.off('routeChangeComplete', onRoute)
    }
  }, [router])

  return (
    <div id='arona-splash-container' className='arona-splash' ref={ref}>
      <canvas className='arona-splash-canvas' ref={canvasRef} />
      <svg viewBox='0 0 1728 1117' preserveAspectRatio='xMinYMin slice' fill='none' xmlns='http://www.w3.org/2000/svg'>
        <g clipPath='url(#arona-splash-clip)'>
          <g className='triangle-group'>
            {TRIANGLES.map((d, i) => (
              <path key={i} d={d} />
            ))}
          </g>
          <g className='breath-group'>
            <path
              className='circle-path'
              fillRule='evenodd'
              clipRule='evenodd'
              d='M864 769C979.98 769 1074 674.98 1074 559C1074 443.02 979.98 349 864 349C748.02 349 654 443.02 654 559C654 674.98 748.02 769 864 769ZM864 749.909C969.436 749.909 1054.91 664.436 1054.91 559C1054.91 453.564 969.436 368.091 864 368.091C758.564 368.091 673.091 453.564 673.091 559C673.091 664.436 758.564 749.909 864 749.909Z'
            />
            <path className='led-path' d='M934.636 392.273H792.727L757.091 447H970.909L934.636 392.273Z' />
            <path className='led-path' d='M969.636 450.182H897.727L934.636 504.273L969.636 450.182Z' />
            <path className='led-path' d='M792.091 500.455L828.364 447L900.909 555.182L863.364 609.273L792.091 500.455Z' />
            <path
              className='led-path'
              d='M900.909 667.182L865.909 612.455L903.5 558.364L973.455 667.182L937.818 721.909H796.545L760.273 667.182L796.545 612.455L832.818 667.182H900.909Z'
            />
          </g>
        </g>
        <defs>
          <clipPath id='arona-splash-clip'>
            <rect width='1728' height='1117' fill='white' />
          </clipPath>
          <filter id='arona-splash-glow'>
            <feGaussianBlur stdDeviation='4' result='blur' />
            <feFlood className='glow-color' floodOpacity='2.5' />
            <feComposite in2='blur' operator='in' />
            <feComposite in='SourceGraphic' />
          </filter>
        </defs>
      </svg>
    </div>
  )
}

export default Splash

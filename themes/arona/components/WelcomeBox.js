'use client'

import { siteConfig } from '@/lib/config'
import { useEffect, useRef } from 'react'
import CONFIG from '../config'

/**
 * 首页 Banner 中央的玻璃欢迎框
 * 复刻 Endless647 WelcomeBox.astro + WelcomeBoxController.vue
 * - 大标题显示站点简介
 * - 头像 / 站名 / 一言（打字机）/ 社交图标
 * - 鼠标视差（rotateX / rotateY）+ 渐变角度跟随
 */
export const WelcomeBox = () => {
  const boxRef = useRef(null)
  const infoRef = useRef(null)
  const mottoRef = useRef(null)
  const typingRef = useRef(null)

  const title = siteConfig('TITLE')
  const description = siteConfig('DESCRIPTION')
  const avatar = siteConfig('ARONA_AVATAR', siteConfig('AVATAR') || '/arona/avatar.webp', CONFIG)

  const hitokotoEnable = siteConfig('ARONA_HITOKOTO_ENABLE', true, CONFIG)
  const mottos = (() => {
    const list = siteConfig('ARONA_HITOKOTO_LIST', null, CONFIG)
    if (hitokotoEnable && Array.isArray(list) && list.length > 0) return list
    return [description || 'Hello World']
  })()

  const social = siteConfig('ARONA_SOCIAL', [], CONFIG)

  /* 首页加载飞入（复刻 blog 子站 Banner 的 fade-blur-in）。
     三条硬要求，逐条对应实现：
      ① 消除「页面都加载好了又突然飞入」——欢迎框 SSR 首帧就带
         arona-fly-pending 处于隐藏态（opacity0/scale1.5/blur16）。Splash
         全屏遮罩期间它本就不可见，遮罩淡出后直接从隐藏态顺滑飞入，视觉
         连续；不再出现「先正常显示→再跳回起点变形」的突兀。
      ② 主标题等飞入动画播完才显示——主标题淡入走 CSS animation-delay
         （见 style.js，延迟≈飞入时长），随 arona-fly-in 一起启动，无需 JS
         监听 animationend，时序更稳、不会中途跳变。
      ③ 每次加载主页都播放——不读 sessionStorage 去重；有 Splash 在播时
         等 splash-done 再飞（否则被遮罩盖住看不到），无 Splash 时下一帧
         立即飞。5s 安全兜底防止事件丢失导致永久隐藏。 */
  useEffect(() => {
    const box = boxRef.current
    if (!box) return undefined

    /* 无障碍降级：直接显示（含主标题），不播任何动画 */
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      box.classList.remove('arona-fly-pending')
      return undefined
    }

    let started = false
    let raf = 0
    let safety = 0
    const start = () => {
      if (started) return
      started = true
      window.clearTimeout(safety)
      window.removeEventListener('arona:splash-done', start)
      box.classList.remove('arona-fly-pending')
      void box.offsetWidth // 强制重排，确保隐藏起点样式真正应用过一次
      box.classList.add('arona-fly-in')
    }

    /* Splash 正在播 → 等它淡出派发事件；否则（二次访问/被跳过）下一帧立即飞入 */
    if (document.documentElement.classList.contains('arona-splash-loading')) {
      window.addEventListener('arona:splash-done', start)
      safety = window.setTimeout(start, 5000)
    } else {
      raf = window.requestAnimationFrame(start)
    }

    return () => {
      if (raf) window.cancelAnimationFrame(raf)
      window.clearTimeout(safety)
      window.removeEventListener('arona:splash-done', start)
    }
  }, [])

  // 3D 视差：桌面跟随指针，移动端随设备姿态（陀螺仪），无传感器时自动摆动兜底
  useEffect(() => {
    const box = boxRef.current
    const info = infoRef.current
    if (!box || !info) return
    const MULTIPLE = 30
    const MAX_TILT = 5          // 桌面指针视差上限（保持不变）
    const MOBILE_MAX_TILT = 8   // 移动端陀螺仪上限：从 5° 提到 8°（用户要求更敏感）
    const ORIENT_GAIN = 0.35    // 陀螺仪灵敏度：从 0.2 提到 0.35
    /* 渐变角度不用每帧都改。
       .arona-info-box 上有 backdrop-filter，改它自己的背景会让这块
       半透明玻璃每帧重新合成一次背后的模糊 —— 60fps 下这是本页最贵的
       一段绘制。角度本身变化很慢，压到 ~10fps 肉眼几乎看不出，绘制少 6 倍。 */
    const GRADIENT_INTERVAL = 100
    let lastGradient = 0
    let rect = null
    let raf = 0
    let disposed = false
    // cur 逐帧逼近 target，纯合成层插值，避免突变；两者都是角度(deg)
    let curX = 0, curY = 0, targetX = 0, targetY = 0
    // 触屏设备走陀螺仪/自动摆动；桌面走指针视差
    const coarse = window.matchMedia('(hover: none)').matches
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let orientOn = false
    // 以首次读数为零点，消除各人握持姿态差异（否则有人拿手机天然偏 30°）
    let baseBeta = null, baseGamma = null

    const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v))
    const getAngle = (x, y) => {
      const r = Math.atan2(y, x)
      let a = r * (180 / Math.PI)
      if (a < 0) a += 360
      return a
    }
    /* 原来每个 pointermove 都直接 getBoundingClientRect()：这是同步布局读，
       鼠标划过时每帧强制一次样式计算。改成缓存，只在 resize/scroll 后失效。 */
    const measure = () => { rect = box.getBoundingClientRect() }
    measure()

    const render = () => {
      if (disposed) return
      // 陀螺仪未启用/未授权时，移动端给一段轻柔的自动 3D 摆动兜底
      if (coarse && !reduce && !orientOn) {
        const t = performance.now()
        // 自动摆动兜底幅度同步加大，和陀螺仪更敏感的观感一致
        targetX = Math.sin(t / 1700) * 4.5
        targetY = Math.cos(t / 2200) * 6
      }
      curX += (targetX - curX) * 0.1
      curY += (targetY - curY) * 0.1
      box.style.transform = `rotateY(${curY.toFixed(2)}deg) rotateX(${curX.toFixed(2)}deg)`
      const now = performance.now()
      if (now - lastGradient >= GRADIENT_INTERVAL) {
        lastGradient = now
        const dx = curY * MULTIPLE
        const dy = -curX * MULTIPLE
        info.style.background = `linear-gradient(${Math.floor(getAngle(dy, dx))}deg, var(--infobox-background-initial), var(--infobox-background-final))`
      }
      raf = window.requestAnimationFrame(render)
    }
    raf = window.requestAnimationFrame(render)

    // 桌面：指针视差
    const parallax = e => {
      if (!rect) return
      const dx = e.clientX - rect.x - rect.width / 2
      const dy = e.clientY - rect.y - rect.height / 2
      targetY = clamp(dx / MULTIPLE, -MAX_TILT, MAX_TILT)
      targetX = clamp(-dy / MULTIPLE, -MAX_TILT, MAX_TILT)
    }
    const reset = () => { targetX = 0; targetY = 0 }
    if (!coarse) {
      box.addEventListener('pointermove', parallax)
      box.addEventListener('pointerleave', reset)
    }

    /* 移动端：陀螺仪随设备姿态 3D 倾斜。
       touchmove 会触发 pointercancel→pointerleave，旧实现在那里 reset，
       导致手指一碰 3D 就归零——这正是移动端「3D 消失」的根因。
       现在移动端不再挂 pointer leave reset，改由 deviceorientation 驱动。 */
    const onOrient = e => {
      if (e.beta == null && e.gamma == null) return
      if (baseBeta === null) { baseBeta = e.beta || 0; baseGamma = e.gamma || 0 }
      // gamma=左右倾 → rotateY；beta=前后倾 → rotateX；灵敏度 0.35，夹在 ±8°
      targetX = clamp(-((e.beta || 0) - baseBeta) * ORIENT_GAIN, -MOBILE_MAX_TILT, MOBILE_MAX_TILT)
      targetY = clamp(((e.gamma || 0) - baseGamma) * ORIENT_GAIN, -MOBILE_MAX_TILT, MOBILE_MAX_TILT)
    }
    const enableOrient = () => {
      if (orientOn || reduce || typeof window.DeviceOrientationEvent === 'undefined') return
      orientOn = true
      window.addEventListener('deviceorientation', onOrient)
    }
    let askPermission = null
    if (coarse && !reduce) {
      if (typeof window.DeviceOrientationEvent !== 'undefined' &&
          typeof window.DeviceOrientationEvent.requestPermission === 'function') {
        // iOS 13+：必须在用户手势里申请权限，复用首次 touchstart
        askPermission = async () => {
          document.removeEventListener('touchstart', askPermission)
          askPermission = null
          try {
            const r = await window.DeviceOrientationEvent.requestPermission()
            if (r === 'granted') enableOrient()
          } catch (e) { /* 拒绝则继续自动摆动兜底 */ }
        }
        document.addEventListener('touchstart', askPermission, { passive: true })
      } else {
        // Android 等无需授权的浏览器直接监听
        enableOrient()
      }
    }

    window.addEventListener('resize', measure, { passive: true })
    window.addEventListener('scroll', measure, { passive: true })
    return () => {
      disposed = true
      window.cancelAnimationFrame(raf)
      box.removeEventListener('pointermove', parallax)
      box.removeEventListener('pointerleave', reset)
      window.removeEventListener('deviceorientation', onOrient)
      if (askPermission) document.removeEventListener('touchstart', askPermission)
      window.removeEventListener('resize', measure)
      window.removeEventListener('scroll', measure)
    }
  }, [])

  // 打字机
  useEffect(() => {
    const el = mottoRef.current
    if (!el) return
    const text = mottos[Math.floor(Math.random() * mottos.length)] || ''
    let i = 0
    el.textContent = ''
    const tick = () => {
      if (i < text.length) {
        el.textContent += text[i]
        i += 1
        typingRef.current = window.setTimeout(tick, Math.random() * 150 + 50)
      }
    }
    typingRef.current = window.setTimeout(tick, 220)
    return () => clearTimeout(typingRef.current)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <div className='arona-welcome-container'>
      <div className='arona-welcome-box arona-fly-pending' ref={boxRef} style={{ transform: 'rotateY(0deg) rotateX(0deg)' }}>
        {description && (
          /* 首页唯一 h1：站点标语。列表卡片标题已改 h2，这里补上页面主标题，
             让标题层级完整（h1 → h2）。样式走类选择器，视觉不变。 */
          <h1 className='arona-welcome-text'>{description}</h1>
        )}
        <div className='arona-info-box' ref={infoRef}>
          <img className='avatar' src={avatar} alt='avatar' loading='lazy' />
          <span className='name'>{title}</span>
          <span className='motto'>
            <span ref={mottoRef} />
            <span className='pointer' />
          </span>
          {Array.isArray(social) && social.length > 0 && (
            <ul>
              {social.map((item, idx) => (
                <li key={idx}>
                  <a href={item.url} target='_blank' rel='noopener noreferrer' aria-label={item.icon}>
                    <i className={`${item.icon} social`} aria-hidden='true' />
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  )
}

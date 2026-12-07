'use client'

import Comment from '@/components/Comment'
import replaceSearchResult from '@/components/Mark'
import NotionPage from '@/components/NotionPage'
import ShareBar from '@/components/ShareBar'
import SmartLink from '@/components/SmartLink'
import { siteConfig } from '@/lib/config'
import { useGlobal } from '@/lib/global'
import { isBrowser } from '@/lib/utils'
import { Transition } from '@headlessui/react'
import { useRouter } from 'next/router'
import { useEffect, useState } from 'react'
import { BackToTop } from './components/BackToTop'
import { Banner } from './components/Banner'
import BlogListArchive from './components/BlogListArchive'
import { BlogListPage } from './components/BlogListPage'
import { BlogListScroll } from './components/BlogListScroll'
import Catalog from './components/Catalog'
import ClickFireworks from './components/ClickFireworks'
import ClickRipple from './components/ClickRipple'
import CommandPalette from './components/CommandPalette'
import { DetailBreath } from './components/DetailBreath'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import ImageShimmer from './components/ImageShimmer'
import LinkMicro from './components/LinkMicro'
import UpgradeLinks from './components/UpgradeLinks'
import { PointerGlow } from './components/PointerGlow'
import { PostLock } from './components/PostLock'
import { ReadingFlow } from './components/ReadingFlow'
import ReadingProgress from './components/ReadingProgress'
import RouteTransition from './components/RouteTransition'
import ScrollReveal from './components/ScrollReveal'
import SearchInput from './components/SearchInput'
import { SideBar } from './components/SideBar'
import SpinePlayer from './components/SpinePlayer'
import { TimelineAxis } from './components/TimelineAxis'
import Splash from './components/Splash'
import CONFIG from './config'
import { Style } from './style'

/**
 * 基础布局框架（Endless647 风格）
 * 结构：Splash -> Banner(75vh 英雄区) -> Header(粘性玻璃导航) -> main -> Footer -> 回到顶部
 * 额外挂件：点击烟花 / 阅读进度条 / Spine 看板娘
 * @returns {JSX.Element}
 * @constructor
 */
const LayoutBase = props => {
  const { children, post } = props
  const { onLoading, fullWidth, isDarkMode, updateDarkMode } = useGlobal()
  const router = useRouter()

  const SHOW_SPLASH = siteConfig('ARONA_SPLASH', true, CONFIG)
  const SHOW_FIREWORKS = siteConfig('ARONA_FIREWORKS', true, CONFIG)
  const SHOW_SPINE = siteConfig('ARONA_SPINE_ENABLE', true, CONFIG)
  const SHOW_PROGRESS = siteConfig('ARONA_READING_PROGRESS', true, CONFIG)
  const SHOW_TOTOP = siteConfig('ARONA_BACK_TO_TOP', true, CONFIG)
  const SHOW_REVEAL = siteConfig('ARONA_SCROLL_REVEAL', true, CONFIG)
  const SHOW_ROUTE_TRANSITION = siteConfig('ARONA_ROUTE_TRANSITION', true, CONFIG)
  const SHOW_CLICK_RIPPLE = siteConfig('ARONA_CLICK_RIPPLE', true, CONFIG)
  const SHOW_POINTER_GLOW = siteConfig('ARONA_POINTER_GLOW', true, CONFIG)
  const SHOW_READING_FLOW = siteConfig('ARONA_READING_FLOW', true, CONFIG)
  const SHOW_COUNTER_BREATH = siteConfig('ARONA_COUNTER_BREATH', true, CONFIG)
  const SHOW_LINK_MICRO = siteConfig('ARONA_LINK_MICRO', true, CONFIG)
  const SHOW_UPGRADE_LINKS = siteConfig('ARONA_UPGRADE_HTTP_LINKS', true, CONFIG)
  const SHOW_COMMAND_PALETTE = siteConfig('ARONA_COMMAND_PALETTE', true, CONFIG)
  const SHOW_IMAGE_SHIMMER = siteConfig('ARONA_IMAGE_SHIMMER', true, CONFIG)
  const SHOW_TIMELINE_AXIS = siteConfig('ARONA_TIMELINE_AXIS', true, CONFIG)
  const [paletteOpen, setPaletteOpen] = useState(false)

  /* ⌘K 的全局快捷键在 CommandPalette 内注册；它关闭时通过自定义事件
     通知这里打开（组件常驻，事件监听不随 open 卸载）。路由切换顺手关面板。 */
  useEffect(() => {
    if (!SHOW_COMMAND_PALETTE) return undefined
    const open = () => setPaletteOpen(true)
    const close = () => setPaletteOpen(false)
    document.addEventListener('arona:open-command', open)
    router?.events?.on('routeChangeComplete', close)
    return () => {
      document.removeEventListener('arona:open-command', open)
      router?.events?.off('routeChangeComplete', close)
    }
  }, [SHOW_COMMAND_PALETTE, router])

  // 将 NotionNext 的深色状态同步到 <html> 的 class 与 theme 属性（供 CSS 变量切换）
  useEffect(() => {
    const root = document.documentElement
    root.classList.remove(isDarkMode ? 'light' : 'dark')
    root.classList.add(isDarkMode ? 'dark' : 'light')
    root.setAttribute('theme', isDarkMode ? 'dark' : 'light')
  }, [isDarkMode])

  // 首次加载应用已保存的主题偏好（Arona / Plana / System）
  useEffect(() => {
    try {
      const pref = localStorage.getItem('arona-theme-pref')
      if (pref === 'light') updateDarkMode?.(false)
      else if (pref === 'dark') updateDarkMode?.(true)
      else if (pref === 'system') {
        updateDarkMode?.(window.matchMedia('(prefers-color-scheme: dark)').matches)
      }
    } catch (e) {
      /* ignore */
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <div id='theme-arona' className={`${siteConfig('FONT_STYLE')} arona-root scroll-smooth`}>
      <Style />

      {/* 开屏 */}
      {SHOW_SPLASH && <Splash />}
      {/* 点击烟花 */}
      {SHOW_FIREWORKS && <ClickFireworks />}
      {/* 点击涟漪（05，只在可交互元素内扩散，与烟花互补） */}
      {SHOW_CLICK_RIPPLE && <ClickRipple />}
      {/* 路由转场（03，进度线是这里唯一的 DOM） */}
      {SHOW_ROUTE_TRANSITION && <RouteTransition />}
      {/* 阅读进度条 */}
      {SHOW_PROGRESS && <ReadingProgress />}
      {/* 滚动进场 + 卡片鼠标高光 */}
      {SHOW_REVEAL && <ScrollReveal />}
      {/* 指针柔光 + 玻璃卡片磁吸倾斜（09，仅精确指针设备） */}
      {SHOW_POINTER_GLOW && <PointerGlow />}
      {/* 阅读流：段落焦点提亮 + 正文大块落定（10，仅文章页有目标） */}
      {SHOW_READING_FLOW && <ReadingFlow />}
      {/* 细节呼吸：字数 / 阅读时长滚动落定（11） */}
      {SHOW_COUNTER_BREATH && <DetailBreath />}
      {/* 链接微交互：标题 # 锚点点击复制（12，下划线部分纯 CSS） */}
      {SHOW_LINK_MICRO && <LinkMicro />}
      {/* 外链强制 HTTPS：防 http 明文友链被劫持到恶意站点 */}
      {SHOW_UPGRADE_LINKS && <UpgradeLinks />}
      {/* 图片骨架微光：只给承载容器加覆盖层，不碰 img 的 transform/opacity */}
      {SHOW_IMAGE_SHIMMER && <ImageShimmer />}
      {/* 大事记长轴：仅日志页激活，扫描日期标题注入时间线（组件内部自判路由） */}
      {SHOW_TIMELINE_AXIS && <TimelineAxis />}
      {/* Spine 看板娘 */}
      {SHOW_SPINE && <SpinePlayer />}

      {/* Banner 英雄区 */}
      <Banner {...props} />

      {/* 玻璃导航 */}
      <Header {...props} onCommandPalette={() => setPaletteOpen(true)} />

      {/* 主体 */}
      <main className='arona-main'>
        {/* 主体进场。
            原来 enter 是 duration-700 + translate-y-16（64px）：
            ① 700ms 比卡片自身的进场（420ms）还慢，两者叠在一起时
               卡片先落定、整块内容还在往上飘，看着像没对齐；
            ② 64px 的位移在长页面上会让首屏文字整体「从下面顶上来」，
               阅读位置跟着动，比短位移更晕。
            收敛成 500ms / 32px，与卡片进场同步收尾。
            leave 用更短的 200ms：离场不需要仪式感，越快越好。 */}
        <Transition
          show={!onLoading}
          appear={true}
          enter='transition ease-out duration-500 transform'
          enterFrom='opacity-0 translate-y-8'
          enterTo='opacity-100'
          leave='transition ease-in duration-200 transform'
          leaveFrom='opacity-100 translate-y-0'
          leaveTo='opacity-0 -translate-y-8'
          unmount={false}>
          {props.slotTop}
          {children}
        </Transition>
      </main>

      {/* 玻璃页脚 */}
      <Footer {...props} />

      {/* 回到顶部 */}
      {SHOW_TOTOP && <BackToTop />}

      {/* ⌘K 命令面板：常驻挂载才能监听全局快捷键，关闭时不渲染内容 */}
      {SHOW_COMMAND_PALETTE && (
        <CommandPalette
          open={paletteOpen}
          onClose={() => setPaletteOpen(false)}
          {...props}
        />
      )}
    </div>
  )
}

/**
 * 首页
 * @param {*} props
 * @returns 此主题首页就是列表
 */
const LayoutIndex = props => {
  return <LayoutPostList {...props} />
}

/**
 * 文章列表
 * @param {*} props
 * @returns
 */
const LayoutPostList = props => {
  const { category, tag } = props
  const { fullWidth } = useGlobal()
  const LIST_STYLE = siteConfig('ARONA_POST_LIST_STYLE', 'scroll', CONFIG)

  const list =
    LIST_STYLE === 'page' ? <BlogListPage {...props} /> : <BlogListScroll {...props} />

  return (
    <div className='arona-container arona-posts-content'>
      {category && (
        <div className='arona-list-heading'>
          <i className='fas fa-folder-open' /> {category}
        </div>
      )}
      {tag && <div className='arona-list-heading'>#{tag}</div>}

      {fullWidth ? (
        list
      ) : (
        <div className='arona-main-flex'>
          <div className='arona-content-col'>{list}</div>
          <div className='arona-sidebar'>
            <SideBar {...props} />
          </div>
        </div>
      )}
    </div>
  )
}

/**
 * 文章详情页
 * @param {*} props
 * @returns
 */
const LayoutSlug = props => {
  const { post, lock, validPassword } = props
  const { fullWidth } = useGlobal()
  const router = useRouter()
  const waiting404 = siteConfig('POST_WAITING_TIME_FOR_404') * 1000

  useEffect(() => {
    if (!post) {
      setTimeout(() => {
        if (isBrowser) {
          const article = document.querySelector('#article-wrapper #notion-article')
          if (!article) {
            router.push('/404').then(() => {
              console.warn('找不到页面', router.asPath)
            })
          }
        }
      }, waiting404)
    }
  }, [post])

  const hasToc = !fullWidth && post?.toc && post.toc.length > 2

  return (
    <>
      {lock ? (
        <PostLock validPassword={validPassword} />
      ) : (
        post && (
          <>
            <div className={`arona-post-layout ${hasToc ? '' : 'no-toc'}`}>
              <article className='arona-view-box'>
                <div className='arona-content'>
                  <div id='article-wrapper'>
                    <NotionPage post={post} />
                    <ShareBar post={post} />
                  </div>
                </div>
              </article>

              {hasToc && (
                <aside className='arona-toc-sidebar'>
                  <Catalog toc={post.toc} />
                </aside>
              )}
            </div>

            <div className='arona-container'>
              <Comment frontMatter={post} />
            </div>
          </>
        )
      )}
    </>
  )
}

/**
 * 404页
 * @param {*} props
 * @returns
 */
const Layout404 = props => {
  const router = useRouter()
  useEffect(() => {
    setTimeout(() => {
      const article = isBrowser && document.getElementById('article-wrapper')
      if (!article) {
        router.push('/').then(() => {})
      }
    }, 3000)
  }, [])

  return (
    <div className='arona-404'>
      <img src='/arona/NotFound.webp' alt='404' className='arona-404-img' />
      <div className='arona-404-text'>
        <h2>
          <i className='mr-2 fas fa-spinner animate-spin' />
          <span className='arona-404-digits'>
            {'404'.split('').map((d, i) => (
              <span key={i} className='arona-404-digit'>{d}</span>
            ))}
          </span>
        </h2>
        {/* 文案逐字浮现（14）：延迟在 CSS 侧压在 1.3s 内，
            页面 3 秒后自动跳首页，动画必须先播完 */}
        <p className='arona-404-sub'>
          {'页面无法加载，即将返回首页'.split('').map((c, i) => (
            <span key={i} className='arona-404-char' style={{ animationDelay: `${420 + i * 45}ms` }}>
              {c}
            </span>
          ))}
        </p>
      </div>
    </div>
  )
}

/**
 * 搜索页
 * @param {*} props
 * @returns
 */
const LayoutSearch = props => {
  const { keyword } = props
  const router = useRouter()
  useEffect(() => {
    if (isBrowser) {
      const container = document.getElementById('posts-wrapper')
      if (keyword && container) {
        replaceSearchResult({
          doms: container,
          search: keyword,
          target: {
            element: 'span',
            className: 'text-red-500 border-b border-dashed'
          }
        })
      }
    }
  }, [router])

  return (
    <div className='arona-container arona-posts-content'>
      <div className='arona-search-bar'>
        <SearchInput {...props} />
      </div>
      <LayoutPostList {...props} />
    </div>
  )
}

/**
 * 归档列表
 * @param {*} props
 * @returns
 */
const LayoutArchive = props => {
  const { archivePosts } = props
  return (
    <div className='arona-container arona-posts-content'>
      {Object.keys(archivePosts).map(archiveTitle => (
        <BlogListArchive key={archiveTitle} archiveTitle={archiveTitle} archivePosts={archivePosts} />
      ))}
    </div>
  )
}

/**
 * 分类列表
 * @param {*} props
 * @returns
 */
const LayoutCategoryIndex = props => {
  const { categoryOptions } = props
  return (
    <div className='arona-container arona-posts-content'>
      <div id='category-list' className='arona-tag-cloud'>
        {categoryOptions?.map(category => (
          <SmartLink key={category.name} href={`/category/${category.name}`} className='arona-cloud-item'>
            {/* 内层只承载错相漂浮（08）：外层的进场 animation 与 hover 的
                transform 都挂在 .arona-cloud-item 上，三者不抢同一个属性。 */}
            <span className='arona-cloud-inner'>
              <i className='fas fa-folder' />
              {category.name}(
              <span className='arona-count' data-arona-count={category.count}>
                {category.count}
              </span>
              )
            </span>
          </SmartLink>
        ))}
      </div>
    </div>
  )
}

/**
 * 标签列表
 * @param {*} props
 * @returns
 */
const LayoutTagIndex = props => {
  const { tagOptions } = props
  return (
    <div className='arona-container arona-posts-content'>
      <div id='tags-list' className='arona-tag-cloud'>
        {tagOptions?.map(tag => (
          <SmartLink
            key={tag.name}
            href={`/tag/${encodeURIComponent(tag.name)}`}
            className={`arona-cloud-item notion-${tag.color}_background`}>
            <span className='arona-cloud-inner'>
              <i className='fas fa-tag' />
              {tag.name}
              {tag.count ? (
                <>
                  (
                  <span className='arona-count' data-arona-count={tag.count}>
                    {tag.count}
                  </span>
                  )
                </>
              ) : null}
            </span>
          </SmartLink>
        ))}
      </div>
    </div>
  )
}

export {
  Layout404,
  LayoutArchive,
  LayoutBase,
  LayoutCategoryIndex,
  LayoutIndex,
  LayoutPostList,
  LayoutSearch,
  LayoutSlug,
  LayoutTagIndex,
  CONFIG as THEME_CONFIG
}

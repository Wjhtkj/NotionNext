'use client'

import { useRouter } from 'next/router'
import { useEffect } from 'react'

/**
 * 大事记长轴：日志页顶部的横向时间线模块（默认收起，点击展开）
 *
 * 数据源 = 现有日志页正文里的 `### YYYY-MM-DD｜标题`（Notion heading → react-notion-x 渲染成 h1~h4）。
 * 不改任何 Notion 写作习惯 —— 你照旧写日志，组件负责读出来、正序排列、画成横向轴。
 *
 * 三条不变量：
 * · 只读 DOM、只加自己的 DOM，不动日志正文结构（除了给命中的标题补 id 供跳转）；
 * · 没跑 JS 时就是普通日志页，天然正确 —— 长轴是渐进增强，不是内容本身；
 * · 只在日志页激活（slug = log），其他页面连扫描都不做，零开销。
 *
 * 组件范式沿用 DetailBreath：WeakSet 防重 + MutationObserver 兜底异步渲染 +
 * routeChangeComplete 重扫 + 完整 cleanup。展开态节点依次淡入；不用 IntersectionObserver
 * —— 横向滚动里「滚到才渐显」体验差，展开即全显示更可靠。
 */

const LOG_SLUG = 'log'
/* 同时认全角｜与半角|，兼容历史条目 */
const DATE_TITLE = /^(\d{4})-(\d{1,2})-(\d{1,2})\s*[｜|]\s*(.+)$/
/* react-notion-x 标题：外层 .notion-h 容器（带锚点 id，勿覆盖），内层 h1~h4 是真标题。
   线上实测日期标题是 ####（h4）。优先取内层 h1~h4，取不到再退回容器。 */
const HEADING_SELECTOR = 'h1, h2, h3, h4'
const CONTAINER_HEADING_SELECTOR = '.notion-h'
const AXIS_ROOT_ID = 'arona-timeline-axis'
const CONTENT_SELECTORS = ['#article-wrapper', '.arona-content', '#notion-article']

const isLogPage = asPath => {
  const path = (asPath || '').split(/[?#]/)[0].replace(/\/+$/, '')
  return path === `/${LOG_SLUG}` || path.endsWith(`/${LOG_SLUG}`)
}

/* 从标题元素里提取 {date, month, title}；不是日期标题就返回 null */
const parseHeading = el => {
  const text = (el.textContent || '').trim()
  const m = text.match(DATE_TITLE)
  if (!m) return null
  const [, y, mo, d, rest] = m
  const month = Number(mo)
  const day = Number(d)
  if (month < 1 || month > 12 || day < 1 || day > 31) return null
  const date = `${y}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`
  return { year: y, month, day, date, title: rest.trim(), el }
}

/* 转义用户内容，避免 innerHTML 注入 */
const esc = s =>
  String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c])

export const TimelineAxis = () => {
  const router = useRouter()

  useEffect(() => {
    if (typeof window === 'undefined') return undefined
    if (!isLogPage(router.asPath)) return undefined

    const findContainer = () => {
      for (const sel of CONTENT_SELECTORS) {
        const el = document.querySelector(sel)
        if (el) return el
      }
      return null
    }

    let axisEl = null
    let mo = null
    let syncRaf = 0

    const build = container => {
      if (!container || document.getElementById(AXIS_ROOT_ID)) return false

      /* 收集所有日期标题，去重。优先取内层 h1~h4（不带 notion 锚点 id，补 id 安全）；
         若该版本 react-notion-x 没有内层 h 标签，再退回 .notion-h 容器。 */
      const seen = new Set()
      const headings = []
      const collect = selector => {
        for (const el of container.querySelectorAll(selector)) {
          const h = parseHeading(el)
          if (!h) continue
          const key = `${h.date}|${h.title}`
          if (seen.has(key)) continue
          seen.add(key)
          headings.push(h)
        }
      }
      collect(HEADING_SELECTOR)
      /* 只有当内层一条都没抓到时，才退回容器，避免给同一标题补两次 id */
      if (!headings.length) collect(CONTAINER_HEADING_SELECTOR)
      if (!headings.length) return false

      /* 正序：早 → 晚；同日按原文先后 */
      headings.sort((a, b) => a.date.localeCompare(b.date))

      /* 给每条标题补 id 供「跳原文」；已有 id 则用现成的 */
      headings.forEach((h, i) => {
        if (!h.el.id) {
          h.anchor = `log-${h.date.replace(/-/g, '')}-${i}`
          h.el.id = h.anchor
        } else {
          h.anchor = h.el.id
        }
      })

      /* 按月份分组：轴上每个月份一段，节点从左到右横排 */
      const groups = []
      for (const h of headings) {
        const key = `${h.year}-${String(h.month).padStart(2, '0')}`
        const last = groups[groups.length - 1]
        if (last && last.key === key) last.items.push(h)
        else groups.push({ key, year: h.year, month: h.month, items: [h] })
      }

      /* 节点沿中轴上下交错：全局序号决定卡片在线上方还是下方，
         跨月份连续计数，避免每个月都从同一侧重头开始。 */
      let seq = 0
      const body = groups
        .map(
          g => `
        <section class="arona-tl-group">
          <div class="arona-tl-month">${g.year} · ${g.month} 月</div>
          <div class="arona-tl-row">
            ${g.items
              .map(h => {
                const side = seq++ % 2 === 0 ? 'is-above' : 'is-below'
                return `
            <div class="arona-tl-node ${side}" data-arona-tl>
              <div class="arona-tl-card">
                <span class="arona-tl-date">${esc(h.date.slice(5))}</span>
                <span class="arona-tl-text">${esc(h.title)}</span>
                <a class="arona-tl-jump" href="#${esc(h.anchor)}" title="跳到日志原文">跳原文 ↗</a>
              </div>
              <span class="arona-tl-stem" aria-hidden="true"></span>
              <span class="arona-tl-dot" aria-hidden="true"></span>
            </div>`
              })
              .join('')}
          </div>
        </section>`
        )
        .join('')

      const root = document.createElement('div')
      root.id = AXIS_ROOT_ID
      root.className = 'arona-tl'
      root.innerHTML = `
        <button type="button" class="arona-tl-toggle" aria-expanded="false" aria-controls="arona-tl-body">
          <span class="arona-tl-title">大 事 记</span>
          <span class="arona-tl-sub">${headings.length} 条记录 · 时间正序</span>
          <span class="arona-tl-arrow" aria-hidden="true">▾</span>
        </button>
        <div class="arona-tl-body" id="arona-tl-body">
          <div class="arona-tl-track">${body}</div>
          <div class="arona-tl-end">横向滑动查看 · 点「跳原文」定位</div>
        </div>`
      axisEl = root

      /* 展开/收起：默认收起，点标题栏切换；展开时节点依次淡入 */
      const toggle = root.querySelector('.arona-tl-toggle')
      const nodes = root.querySelectorAll('[data-arona-tl]')
      nodes.forEach((el, i) => { el.style.transitionDelay = `${i * 35}ms` })
      const onToggle = () => {
        const open = root.classList.toggle('is-expanded')
        toggle.setAttribute('aria-expanded', String(open))
        nodes.forEach(el => el.classList.toggle('is-in', open))
      }
      toggle.addEventListener('click', onToggle)
      root._tlCleanup = () => toggle.removeEventListener('click', onToggle)

      /* 插到正文容器最前面：长轴在顶部，原日志正文保持原样在下方 */
      container.insertBefore(root, container.firstChild)
      return true
    }

    /* WeakSet 记已处理的容器，避免 effect 重挂时重复注入 */
    const processed = new WeakSet()
    const scan = () => {
      const c = findContainer()
      if (!c || processed.has(c)) return
      if (build(c)) processed.add(c)
    }
    scan()

    /* 正文异步渲染，MutationObserver 兜底（一帧一次） */
    const scheduleSync = () => {
      if (syncRaf) return
      syncRaf = requestAnimationFrame(() => {
        syncRaf = 0
        scan()
      })
    }
    mo = new MutationObserver(scheduleSync)
    mo.observe(document.body, { childList: true, subtree: true })

    const onRoute = () => scheduleSync()
    router.events?.on('routeChangeComplete', onRoute)

    return () => {
      axisEl?._tlCleanup?.()
      mo?.disconnect()
      router.events?.off('routeChangeComplete', onRoute)
      if (syncRaf) cancelAnimationFrame(syncRaf)
      /* 路由切走时移除自己注入的轴，避免残留 */
      if (axisEl?.parentNode) axisEl.parentNode.removeChild(axisEl)
      axisEl = null
    }
  }, [router.asPath, router.events])

  return null
}

export default TimelineAxis

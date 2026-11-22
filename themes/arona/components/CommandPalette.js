'use client'

import { useRouter } from 'next/router'
import { useEffect, useMemo, useRef, useState } from 'react'

/**
 * ⌘K / Ctrl+K 命令面板
 *
 * 数据来源：当前页 pageProps 里已有的 posts / latestPosts / tagOptions /
 * categoryOptions（首页与列表页都有），加上静态页面与客户端动作。
 * 不新增 API，不改 Notion —— 全站文章搜索沿用现有的 /search/<关键词> 路由。
 *
 * 键盘事件只在这一个组件里统一收口：⌘K 打开 / Esc 关闭 / ↑↓ 选择 / Enter 执行。
 * Header 里的 Esc 只负责收起抽屉，两者互不抢占。
 */
const PAGES = [
  { title: '首页', href: '/', icon: 'fas fa-house', group: '页面' },
  { title: '日志', href: '/log', icon: 'fas fa-feather-pointed', group: '页面' },
  { title: '友链', href: '/links', icon: 'fas fa-link', group: '页面' },
  { title: '归档', href: '/archive', icon: 'fas fa-box-archive', group: '页面' },
  { title: '分类', href: '/category', icon: 'fas fa-folder', group: '页面' },
  { title: '标签', href: '/tag', icon: 'fas fa-tags', group: '页面' },
  { title: '关于', href: '/about', icon: 'fas fa-circle-info', group: '页面' },
  { title: '搜索', href: '/search', icon: 'fas fa-magnifying-glass', group: '页面' }
]

const CommandPalette = ({ open, onClose, posts, latestPosts, tagOptions, categoryOptions }) => {
  const router = useRouter()
  const inputRef = useRef(null)
  const [query, setQuery] = useState('')
  const [active, setActive] = useState(0)

  const items = useMemo(() => {
    const q = query.trim().toLowerCase()
    const hit = text => !q || String(text || '').toLowerCase().includes(q)
    const list = []

    if (q) {
      list.push({
        key: 'search',
        title: `搜索「${query.trim()}」`,
        hint: '全站',
        icon: 'fas fa-magnifying-glass',
        group: '搜索',
        run: () => router.push(`/search/${encodeURIComponent(query.trim())}`)
      })
    }

    const allPosts = [...(posts || []), ...(latestPosts || [])]
    const seenPost = new Set()
    for (const post of allPosts) {
      const id = post.id || post.slug
      if (!id || seenPost.has(id)) continue
      seenPost.add(id)
      if (!hit(post.title) && !hit(post.summary)) continue
      list.push({
        key: `post-${id}`,
        title: post.title,
        hint: post.publishDay || post.date?.start_date || '文章',
        icon: 'fas fa-file-lines',
        group: '文章',
        run: () => router.push(post.href || `/article/${post.slug || id}`)
      })
      if (list.length > 40) break
    }

    for (const page of PAGES) {
      if (hit(page.title) && list.length < 50) {
        list.push({
          key: `page-${page.href}`,
          title: page.title,
          hint: page.href,
          icon: page.icon,
          group: '页面',
          run: () => router.push(page.href)
        })
      }
    }

    for (const tag of (tagOptions || []).slice(0, 200)) {
      const name = typeof tag === 'string' ? tag : tag.name
      if (!name || !hit(name) || list.length >= 60) continue
      list.push({
        key: `tag-${name}`,
        title: `#${name}`,
        hint: '标签',
        icon: 'fas fa-tag',
        group: '标签',
        run: () => router.push(`/tag/${encodeURIComponent(name)}`)
      })
    }
    for (const cat of (categoryOptions || []).slice(0, 100)) {
      const name = typeof cat === 'string' ? cat : cat.name
      if (!name || !hit(name) || list.length >= 70) continue
      list.push({
        key: `cat-${name}`,
        title: name,
        hint: '分类',
        icon: 'fas fa-folder',
        group: '分类',
        run: () => router.push(`/category/${encodeURIComponent(name)}`)
      })
    }

    const actions = [
      {
        key: 'theme', title: '切换深浅色', hint: '外观', icon: 'fas fa-circle-half-stroke', group: '动作',
        run: () => document.querySelector('.theme-toggle')?.click()
      },
      {
        key: 'copy', title: '复制当前页面链接', hint: '剪贴板', icon: 'fas fa-link', group: '动作',
        run: () => navigator.clipboard?.writeText?.(window.location.href)
      },
      {
        key: 'top', title: '回到顶部', hint: '滚动', icon: 'fas fa-arrow-up', group: '动作',
        run: () => window.scrollTo({ top: 0, behavior: 'smooth' })
      },
      {
        key: 'cursor', title: '切换鼠标特效', hint: '本地设置', icon: 'fas fa-wand-magic-sparkles', group: '动作',
        run: () => {
          const next = localStorage.getItem('cursor-effect-enabled') === 'false'
          localStorage.setItem('cursor-effect-enabled', String(next))
          window.dispatchEvent(new CustomEvent('cursor-effect-toggle', { detail: { enabled: next } }))
        }
      }
    ]
    for (const action of actions) {
      if (hit(action.title) && list.length < 80) list.push(action)
    }
    return list
  }, [query, posts, latestPosts, tagOptions, categoryOptions, router])

  /* 打开时清空上一次的查询并聚焦输入框；关闭时把焦点还给触发按钮 */
  useEffect(() => {
    if (!open) return
    setQuery('')
    setActive(0)
    const id = requestAnimationFrame(() => inputRef.current?.focus())
    return () => cancelAnimationFrame(id)
  }, [open])

  useEffect(() => {
    const onKey = e => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        if (open) onClose?.()
        else document.dispatchEvent(new CustomEvent('arona:open-command'))
        return
      }
      if (!open) return
      if (e.key === 'Escape') {
        e.preventDefault()
        onClose?.()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open, onClose])

  useEffect(() => setActive(0), [query])

  if (!open) return null

  const execute = item => {
    if (!item) return
    onClose?.()
    /* 让面板先退出，再执行路由 / View Transition，避免两层动画打架 */
    setTimeout(() => item.run(), 90)
  }

  const onInputKey = e => {
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setActive(i => (i + 1) % Math.max(items.length, 1))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setActive(i => (i - 1 + Math.max(items.length, 1)) % Math.max(items.length, 1))
    } else if (e.key === 'Enter') {
      e.preventDefault()
      execute(items[active])
    }
  }

  return (
    <div className='arona-command-overlay' onMouseDown={e => { if (e.target === e.currentTarget) onClose?.() }}>
      <div className='arona-command-panel' role='dialog' aria-modal='true' aria-label='命令面板'>
        <div className='arona-command-search'>
          <i className='fas fa-magnifying-glass' aria-hidden='true' />
          <input
            ref={inputRef}
            value={query}
            onChange={e => setQuery(e.target.value)}
            onKeyDown={onInputKey}
            placeholder='搜索文章、页面或输入命令…'
            aria-label='搜索文章、页面或命令'
          />
          <kbd>Esc</kbd>
        </div>
        <div className='arona-command-results'>
          {items.length === 0 && <div className='arona-command-empty'>没有匹配结果</div>}
          {items.map((item, index) => (
            <button
              type='button'
              key={item.key}
              className={`arona-command-item ${index === active ? 'is-active' : ''}`}
              style={{ animationDelay: `${Math.min(index, 8) * 35}ms` }}
              onMouseEnter={() => setActive(index)}
              onClick={() => execute(item)}>
              <i className={`${item.icon} cmd-icon`} aria-hidden='true' />
              <span className='cmd-title'>{item.title}</span>
              <span className='cmd-hint'>{item.hint}</span>
              <i className='fas fa-arrow-right cmd-arrow' aria-hidden='true' />
            </button>
          ))}
        </div>
        <div className='arona-command-foot'>
          <span><kbd>↑</kbd><kbd>↓</kbd> 选择</span>
          <span><kbd>↵</kbd> 打开</span>
          <span className='cmd-count'>{items.length} 项</span>
        </div>
      </div>
    </div>
  )
}

export default CommandPalette

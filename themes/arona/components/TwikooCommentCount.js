import { siteConfig } from '@/lib/config'
import CONFIG from '../config'
import { useEffect, useState } from 'react'

/**
 * TwikooCommentCount —— 文章列表的评论数（自包含版）
 *
 * 不依赖 twikoo.js 全局脚本 / 列表页注入计数器（旧 TwikooCommentCounter 在本站
 * 因路由与脚本加载时序经常失效，才一度改用 Gitalk 计数器）。这里直接按 Twikoo
 * 云函数协议 POST `GET_COMMENTS_COUNT`，按文章 slug 批量取回评论数。
 *
 * - 内存 + sessionStorage 缓存，同一次会话只请求一次
 * - 失败静默降级（返回 null，不显示数字，不影响列表渲染）
 * - 忽略 PR / 非文章路径
 */
const CACHE_KEY = 'twikoo-comment-counts:v1'

const normalizeSlug = slug => {
  if (!slug) return ''
  return String(slug).startsWith('/') ? String(slug) : `/${slug}`
}

const readCache = () => {
  if (typeof window === 'undefined') return {}
  try {
    return JSON.parse(sessionStorage.getItem(CACHE_KEY) || '{}')
  } catch (e) {
    return {}
  }
}

const writeCache = data => {
  if (typeof window === 'undefined') return
  try {
    sessionStorage.setItem(CACHE_KEY, JSON.stringify(data))
  } catch (e) {
    /* 隐私模式下 sessionStorage 可能不可写，忽略 */
  }
}

let inflight = null

const fetchCounts = async (envId, urls) => {
  if (typeof window === 'undefined' || !envId || !urls.length) return {}
  if (inflight) return inflight
  inflight = (async () => {
    const cached = readCache()
    const missing = urls.filter(u => !(u in cached))
    if (missing.length === 0) return cached
    try {
      const res = await fetch(envId, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          event: 'GET_COMMENTS_COUNT',
          urls: missing,
          includeReply: true,
          envId
        })
      })
      if (!res.ok) return cached
      const json = await res.json()
      const list = Array.isArray(json?.data) ? json.data : []
      list.forEach(item => {
        if (item && typeof item.url === 'string') cached[item.url] = item.count || 0
      })
      writeCache(cached)
    } catch (e) {
      /* 网络失败静默降级 */
    }
    return cached
  })().finally(() => {
    inflight = null
  })
  return inflight
}

const TwikooCommentCount = ({ post, className }) => {
  const countEnabled = siteConfig('COMMENT_TWIKOO_COUNT_ENABLE', false, CONFIG)
  const enabled = countEnabled === true || countEnabled === 'true'
  const envId = siteConfig('COMMENT_TWIKOO_ENV_ID', '', CONFIG)
  const slug = normalizeSlug(post?.slug)
  const [count, setCount] = useState(null)

  useEffect(() => {
    if (!enabled || !envId || !slug) return
    let alive = true
    const cached = readCache()
    if (slug in cached) {
      setCount(cached[slug])
      return
    }
    fetchCounts(envId, [slug]).then(all => {
      if (alive && slug in all) setCount(all[slug])
    })
    return () => { alive = false }
  }, [enabled, envId, slug])

  if (!enabled || count === null || count === 0) return null

  return (
    <a href={`${post.slug}?target=comment`} className={`mx-1 arona-comment-count ${className || ''}`}>
      <i className='far fa-comment mr-1' />
      {count}
    </a>
  )
}

export default TwikooCommentCount

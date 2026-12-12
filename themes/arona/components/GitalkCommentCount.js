import { siteConfig } from '@/lib/config'
import CONFIG from '../config'
import { useEffect, useState } from 'react'

/* ------------------------------------------------------------------
 * GitalkCommentCount —— 文章列表的评论数
 *
 * 原 arona 列表挂的是 TwikooCommentCount，但本站评论系统是 Gitalk，
 * 且 Twikoo 计数器开关（COMMENT_TWIKOO_COUNT_ENABLE）默认关闭 →
 * 列表里永远不会显示评论数。
 *
 * 这里改成直接读 Gitalk 的存储后端（GitHub Issues）：
 *   - 每篇文章对应一个 issue，labels = ['Gitalk', <文章 id>]
 *   - issue.comments 即该文章的评论数
 * 一次批量拉全部 issue，按 id 建索引，所有卡片共享同一份请求；
 * 内存 + 会话双缓存（10 分钟），失败静默降级为 0，
 * 绝不因 GitHub 限流 / 断网拖垮列表页。
 * ------------------------------------------------------------------ */

const CACHE_TTL = 10 * 60 * 1000
let memCache = null // { key, at, map }
let inflight = null // { key, promise } 进行中请求，去重

const cacheKey = (owner, repo) => `gitalk-counts:${owner}/${repo}`

function readSession(key) {
  try {
    const raw = window.sessionStorage.getItem(key)
    if (!raw) return null
    const data = JSON.parse(raw)
    if (Date.now() - data.at < CACHE_TTL && data.map) return data.map
  } catch (e) {}
  return null
}

function writeSession(key, map) {
  try {
    window.sessionStorage.setItem(key, JSON.stringify({ at: Date.now(), map }))
  } catch (e) {}
}

function loadCounts(owner, repo) {
  const key = cacheKey(owner, repo)

  if (memCache && memCache.key === key && Date.now() - memCache.at < CACHE_TTL) {
    return Promise.resolve(memCache.map)
  }
  const sessionMap = readSession(key)
  if (sessionMap) {
    memCache = { key, at: Date.now(), map: sessionMap }
    return Promise.resolve(sessionMap)
  }
  if (inflight && inflight.key === key) return inflight.promise

  const api = `https://api.github.com/repos/${owner}/${repo}/issues?labels=Gitalk&state=all&per_page=100`
  const promise = fetch(api, { headers: { Accept: 'application/vnd.github+json' } })
    .then(res => {
      if (!res.ok) throw new Error('HTTP ' + res.status)
      return res.json()
    })
    .then(issues => {
      const map = {}
      if (Array.isArray(issues)) {
        issues.forEach(issue => {
          if (issue.pull_request) return
          const labels = Array.isArray(issue.labels) ? issue.labels : []
          labels.forEach(label => {
            const name = typeof label === 'string' ? label : label && label.name
            // labels = ['Gitalk', <文章 id>]，取非 'Gitalk' 的那个作为 id
            if (name && name !== 'Gitalk') {
              map[name] = (map[name] || 0) + (issue.comments || 0)
            }
          })
        })
      }
      memCache = { key, at: Date.now(), map }
      writeSession(key, map)
      return map
    })
    .catch(() => {
      // 限流 / 断网：退回旧缓存，否则空对象（评论数不显示，不影响列表）
      return readSession(key) || (memCache && memCache.key === key ? memCache.map : {}) || {}
    })
    .finally(() => {
      inflight = null
    })

  inflight = { key, promise }
  return promise
}

const GitalkCommentCount = ({ post, className }) => {
  const enabled = siteConfig('ARONA_GITALK_COMMENT_COUNT', true, CONFIG)
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!enabled || !post?.id) return
    let alive = true
    const owner = siteConfig('COMMENT_GITALK_OWNER', 'Wjhtkj')
    const repo = siteConfig('COMMENT_GITALK_REPO', 'NotionNext')
    loadCounts(owner, repo).then(map => {
      if (alive) setCount(map[post.id] || 0)
    })
    return () => {
      alive = false
    }
  }, [enabled, post?.id])

  if (!enabled || !count) return null

  return (
    <a
      href={`${post.slug}?target=comment`}
      className={`mx-1 arona-comment-count ${className || ''}`}
      title={`${count} 条评论`}
    >
      <i className='far fa-comment mr-1' />
      <span>{count}</span>
    </a>
  )
}

export default GitalkCommentCount

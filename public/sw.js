/*
 * NotionNext PWA Service Worker（v2）
 *
 * 分工：
 * - 带 hash 的构建产物 / 字体 / 图标：cache-first，TTL 完全来自响应头
 *   Cache-Control: max-age=N（由 next.config.js 从 BROWSER_CACHE_TTL 下发），
 *   SW 里不复制一份时长常量，避免两处配置漂移。响应没有 max-age 就不缓存。
 * - HTML 导航：network-first，保证发版后文章立刻可见；断网时回退最近缓存页。
 * - API、跨源请求（含 Notion 与 CF Worker 图片）：完全不接管，
 *   图片交给 Worker 的 immutable 响应头 + 浏览器 HTTP 缓存。
 *
 * 应急：postMessage({type:'CLEAR_CACHE'}) 清缓存；
 *       postMessage({type:'UNREGISTER'}) 注销（PWAInstaller 关闭时只 unregister，不清 Cache Storage）。
 */
const VERSION = 'v2'
const STATIC_CACHE = `notionnext-static-${VERSION}`
const HTML_CACHE = `notionnext-html-${VERSION}`
const CACHE_PREFIX = 'notionnext-'

self.addEventListener('install', event => {
  event.waitUntil(self.skipWaiting())
})

self.addEventListener('activate', event => {
  event.waitUntil(
    caches
      .keys()
      .then(keys =>
        Promise.all(
          keys
            .filter(
              key =>
                key.startsWith(CACHE_PREFIX) &&
                key !== STATIC_CACHE &&
                key !== HTML_CACHE
            )
            .map(key => caches.delete(key))
        )
      )
      .then(() => self.clients.claim())
  )
})

self.addEventListener('message', event => {
  const type = event.data && event.data.type
  if (type === 'CLEAR_CACHE') {
    event.waitUntil(
      caches
        .keys()
        .then(keys =>
          Promise.all(
            keys.filter(key => key.startsWith(CACHE_PREFIX)).map(key => caches.delete(key))
          )
        )
        /* 带 MessageChannel 时给调用方一个回执，方便验收脚本确认清理完成 */
        .then(() => {
          if (event.ports && event.ports[0]) event.ports[0].postMessage({ ok: true })
        })
    )
  } else if (type === 'UNREGISTER') {
    event.waitUntil(
      self.registration.unregister().then(() => {
        if (event.ports && event.ports[0]) event.ports[0].postMessage({ ok: true })
      })
    )
  }
})

self.addEventListener('fetch', event => {
  const request = event.request
  if (request.method !== 'GET') return
  /* data: / chrome-extension: 等 scheme 直接跳过，new URL 也不必解析 */
  if (!request.url.startsWith('http')) return

  let url
  try {
    url = new URL(request.url)
  } catch (err) {
    return
  }
  /* 跨源图片不进 SW：它们由 Cloudflare Worker 的 immutable 头负责 */
  if (url.origin !== self.location.origin) return
  if (url.pathname.startsWith('/api/')) return

  if (request.mode === 'navigate') {
    event.respondWith(networkFirst(request))
    return
  }
  if (isStaticAsset(url.pathname)) {
    event.respondWith(cacheFirst(request))
  }
})

async function networkFirst(request) {
  try {
    const response = await fetch(request)
    /* 只缓存普通同源 html；带 cookie vary 的个性化响应不进缓存 */
    if (
      response.ok &&
      response.type === 'basic' &&
      !/cookie/i.test(response.headers.get('vary') || '')
    ) {
      const cache = await caches.open(HTML_CACHE)
      await cache.put(request, sanitizedClone(response))
    }
    return response
  } catch (err) {
    const cache = await caches.open(HTML_CACHE)
    const cached = (await cache.match(request)) || (await cache.match('/'))
    if (cached) return cached
    return new Response('Offline', {
      status: 503,
      headers: { 'Content-Type': 'text/plain; charset=utf-8' }
    })
  }
}

async function cacheFirst(request) {
  const cache = await caches.open(STATIC_CACHE)
  const cached = await cache.match(request)
  if (cached && !isExpired(cached)) return cached
  if (cached) await cache.delete(request)

  const response = await fetch(request)
  /* 没写 max-age 的响应一律不缓存，宁可每次都回源 */
  if (response.ok && response.type === 'basic' && getMaxAge(response) > 0) {
    await cache.put(request, sanitizedClone(response))
  }
  return response
}

/* 去掉 set-cookie 再存；clone 出的 body 与返回给浏览器的 body 互不占用 */
function sanitizedClone(response) {
  const clone = response.clone()
  const headers = new Headers(clone.headers)
  headers.delete('set-cookie')
  return new Response(clone.body, {
    status: clone.status,
    statusText: clone.statusText,
    headers
  })
}

function getMaxAge(response) {
  const match = /(?:^|,)\s*max-age\s*=\s*(\d+)/i.exec(
    response.headers.get('cache-control') || ''
  )
  return match ? Number(match[1]) : 0
}

function isExpired(response) {
  const maxAge = getMaxAge(response)
  const date = Date.parse(response.headers.get('date') || '')
  if (!maxAge || Number.isNaN(date)) return true
  return Date.now() - date >= maxAge * 1000
}

function isStaticAsset(path) {
  return (
    path.startsWith('/_next/static/') ||
    path.startsWith('/vendor/fontawesome/') ||
    path.startsWith('/arona/') ||
    path.startsWith('/themes/') ||
    path.startsWith('/svg/') ||
    /\/icon-(192|512)(-maskable)?\.png$/.test(path) ||
    ['/favicon.ico', '/favicon.svg', '/avatar.png', '/manifest.json'].includes(path) ||
    /\.(woff2?|ttf|otf|eot)$/.test(path)
  )
}

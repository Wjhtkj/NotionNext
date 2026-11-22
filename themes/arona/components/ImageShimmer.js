'use client'

import { useRouter } from 'next/router'
import { useEffect } from 'react'

/**
 * 图片加载骨架微光
 *
 * 只给承载图片的容器加一层 ::before/::after 覆盖层，不碰 img 自身的
 * opacity / transform —— 正文图片同时受 10 阅读流（scale 落定）与
 * ScrollReveal 进场控制，抢同一个属性必出闪烁。
 *
 * 绑定标记用实例级 WeakMap / WeakSet，绝不写 data 属性：
 * effect 在 StrictMode 下会跑两轮，data 标记残留会让第二轮直接跳过。
 */
const ImageShimmer = () => {
  const router = useRouter()

  useEffect(() => {
    const hosts = new WeakMap()
    const seen = new WeakSet()

    const hostFor = img => {
      if (img.closest('.cover-container')) return img.closest('.cover-container')
      const article = img.closest('#article-wrapper')
      if (article) {
        return (
          img.closest('figure') ||
          img.closest('.lazy-image-wrapper') ||
          img.parentElement
        )
      }
      return null
    }

    const settle = img => {
      const host = hosts.get(img)
      if (host) host.classList.add('is-loaded')
    }

    const mark = img => {
      if (!img || seen.has(img)) return
      const host = hostFor(img)
      if (!host) return
      seen.add(img)
      hosts.set(img, host)
      host.classList.add('arona-shimmer-host')
      if (img.complete && img.naturalWidth > 0) {
        host.classList.add('is-loaded')
      } else {
        img.addEventListener('load', () => settle(img), { once: true })
        img.addEventListener('error', () => settle(img), { once: true })
      }
    }

    const scan = () => {
      document.querySelectorAll('.cover-container img, #article-wrapper img').forEach(mark)
    }

    const onLoadCapture = e => {
      if (e.target instanceof HTMLImageElement) settle(e.target)
    }
    document.addEventListener('load', onLoadCapture, true)
    scan()

    /* Notion 正文是异步注水的，刚进路由时 img 还没出现；
       用 MutationObserver 兜底，回调里合帧扫描避免频繁触发。 */
    let scanTimer = null
    const scheduleScan = () => {
      if (scanTimer) return
      scanTimer = setTimeout(() => {
        scanTimer = null
        scan()
      }, 120)
    }
    const observer = new MutationObserver(scheduleScan)
    observer.observe(document.documentElement, { childList: true, subtree: true })

    for (const ms of [300, 1000, 2500]) setTimeout(scan, ms)
    router.events.on('routeChangeComplete', scan)

    return () => {
      document.removeEventListener('load', onLoadCapture, true)
      observer.disconnect()
      router.events.off('routeChangeComplete', scan)
      if (scanTimer) clearTimeout(scanTimer)
    }
  }, [router])

  return null
}

export default ImageShimmer

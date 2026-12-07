'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/router'
import { siteConfig } from '@/lib/config'
import CONFIG from '../config'

/**
 * 外链强制 HTTPS（ARONA_UPGRADE_HTTP_LINKS）。
 *
 * 背景：友链等数据存放在 Notion，链接很多是 http:// 明文。明文链接在
 * 某些网络环境（代理 / hosts 改写 / 公共 WiFi 的中间人）下会被劫持到
 * 任意站点——用户实测「男娘测试」友链被跳到黄色网站。HTTPS 有证书
 * 校验，中间人无法伪造，故把站内所有 http 外链升级为 https。
 *
 * 做法：
 *   1. 直接改写 DOM 里 a[href^='http://'] 的 href —— 这样点击、新标签打开、
 *      复制地址拿到的都是 https，最彻底。
 *   2. MutationObserver 监听后续注入（Notion 正文分块异步渲染），持续升级。
 *   3. click 事件委托兜底：极少数在观察间隙被点击的链接，阻止默认跳转并
 *      改用 https 打开。
 *
 * 只在页面本身是 https 时启用：本地开发是 http，跳过以免误伤 localhost。
 * 全部逻辑在 useEffect 内，渲染期不读 window，避免 SSR/hydration 不一致。
 */
const UpgradeLinks = () => {
  const router = useRouter()

  useEffect(() => {
    const enabled = siteConfig('ARONA_UPGRADE_HTTP_LINKS', true, CONFIG)
    if (!enabled || !router) return undefined
    /* 本地 http 环境不升级，避免把 localhost 等也改掉 */
    if (typeof window === 'undefined' || window.location.protocol !== 'https:') return undefined

    const upgrade = a => {
      const href = a.getAttribute('href') || ''
      if (href.toLowerCase().startsWith('http://')) {
        a.setAttribute('href', 'https://' + href.slice(7))
      }
    }

    const scan = () => {
      document.querySelectorAll('a[href^="http://"], a[href^="HTTP://"]').forEach(upgrade)
    }
    scan()

    /* Notion 正文异步注水 / 路由切换后补扫 */
    const onNav = () => {
      scan()
      for (const ms of [300, 900, 1800]) setTimeout(scan, ms)
    }
    router.events.on('routeChangeComplete', onNav)

    /* 持续监听 DOM 变化，覆盖动态插入的链接 */
    const observer = typeof MutationObserver !== 'undefined'
      ? new MutationObserver(scan)
      : null
    if (observer) {
      observer.observe(document.body, { childList: true, subtree: true })
    }

    /* 点击兜底：观察间隙里仍是 http 的外链，阻止跳转并改用 https */
    const onClick = e => {
      const a = e.target && e.target.closest ? e.target.closest('a[href]') : null
      if (!a || a.hasAttribute('download')) return
      const href = a.getAttribute('href') || ''
      if (href.toLowerCase().startsWith('http://')) {
        e.preventDefault()
        window.location.href = 'https://' + href.slice(7)
      }
    }
    document.addEventListener('click', onClick, true)

    return () => {
      document.removeEventListener('click', onClick, true)
      if (observer) observer.disconnect()
      router.events.off('routeChangeComplete', onNav)
    }
  }, [router])

  return null
}

export default UpgradeLinks

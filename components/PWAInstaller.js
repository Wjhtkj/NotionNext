import { siteConfig } from '@/lib/config'
import { useEffect } from 'react'

const PWAInstaller = ({ NOTION_CONFIG }) => {
  const enabled = siteConfig('PWA_ENABLE', false, NOTION_CONFIG)

  useEffect(() => {
    if (typeof window === 'undefined' || !('serviceWorker' in navigator)) {
      return
    }

    let cancelled = false
    let loadHandler

    if (!enabled) {
      navigator.serviceWorker
        .getRegistration('/sw.js')
        .then(registration => {
          if (!cancelled) return registration?.unregister()
        })
        .catch(() => {})

      return () => {
        cancelled = true
      }
    }

    const register = () => {
      if (cancelled) return
      navigator.serviceWorker.register('/sw.js', { scope: '/' }).catch(() => {})
    }

    /* 不等 window.load：本站字体体积大，load 可能被拖几十秒，
       PWA 安装与缓存能力应该尽早可用。DOMContentLoaded 就够了。 */
    if (document.readyState !== 'loading') {
      register()
    } else {
      loadHandler = register
      window.addEventListener('DOMContentLoaded', loadHandler, { once: true })
    }

    return () => {
      cancelled = true
      if (loadHandler) window.removeEventListener('DOMContentLoaded', loadHandler)
    }
  }, [enabled])

  return null
}

export default PWAInstaller

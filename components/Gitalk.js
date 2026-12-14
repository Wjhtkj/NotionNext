import { siteConfig } from '@/lib/config'
import { loadExternalResource } from '@/lib/utils'
import { useEffect } from 'react'

// Gitalk 静态资源一律走站点本地副本（public/vendor/gitalk）。
// jsdelivr 在国内常被墙/极慢，而旧组件串行 await CSS→JS，CDN 一卡评论区就永久空白。
// 本地路径彻底摆脱外部依赖；不读配置里的 CDN，避免环境变量把本地路径又改回外链。
const GITALK_JS = '/vendor/gitalk/gitalk.min.js'
const GITALK_CSS = '/vendor/gitalk/gitalk.css'

// 带超时的资源加载：8s 还没就绪就降级提示，保证评论区一定有反馈而非空白。
const withTimeout = (promise, ms) =>
  Promise.race([
    promise,
    new Promise(resolve => setTimeout(() => resolve(false), ms))
  ])

/**
 * gitalk评论插件
 */
const Gitalk = ({ frontMatter }) => {
  const clientId = siteConfig('COMMENT_GITALK_CLIENT_ID')
  const clientSecret = siteConfig('COMMENT_GITALK_CLIENT_SECRET')
  const repo = siteConfig('COMMENT_GITALK_REPO')
  const owner = siteConfig('COMMENT_GITALK_OWNER')
  const admin = (siteConfig('COMMENT_GITALK_ADMIN') || owner || '').toString().split(',')
  const distractionFreeMode = siteConfig('COMMENT_GITALK_DISTRACTION_FREE_MODE')

  const showError = (msg) => {
    const el = document.getElementById('gitalk-container')
    if (el && !el.querySelector('.gt-container')) {
      el.innerHTML =
        '<div style="padding:18px;color:#888;font-size:13px;line-height:1.7">' +
        '评论区资源加载失败：' + msg +
        '<br>请刷新页面重试。</div>'
    }
  }

  const loadGitalk = async () => {
    try {
      // CSS 与 JS 并行加载（不再串行阻塞），任一 8s 超时即降级
      await Promise.all([
        withTimeout(loadExternalResource(GITALK_CSS, 'css'), 8000),
        withTimeout(loadExternalResource(GITALK_JS, 'js'), 8000)
      ])
      const GitalkLib = window.Gitalk
      if (!GitalkLib) {
        showError('Gitalk 未就绪')
        return
      }
      const gitalk = new GitalkLib({
        clientID: clientId,
        clientSecret: clientSecret,
        repo: repo,
        owner: owner,
        admin: admin,
        id: frontMatter.id,
        distractionFreeMode: distractionFreeMode
      })
      gitalk.render('gitalk-container')
    } catch (e) {
      showError(String(e && e.message ? e.message : e))
    }
  }

  useEffect(() => {
    loadGitalk()
  }, [])

  return <div id="gitalk-container"></div>
}

export default Gitalk

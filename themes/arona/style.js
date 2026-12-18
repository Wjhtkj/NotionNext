/* eslint-disable react/no-unknown-property */
import CONFIG from './config'
import { siteConfig } from '@/lib/config'
import { themeConsoleStyle } from '@/lib/themeConsoleStyle'
/**
 * Endless647 主题全局样式
 * 逐项复刻 astro-theme-AronaNote 的 src/styles/{vars,index,icons}.less
 * 与各组件 <style> 中的样式，颜色全部走 CSS 变量，深色模式只切换变量。
 * 深色选择器：NotionNext 使用 html.dark（Tailwind 约定）。
 * @returns
 */
const Style = () => {
  /* 2026-11-07 新增的六组动效，按配置逐段注入。
     关掉某项时连 CSS 都不进页面，不给浏览器留无用的规则。 */
  const motionCSS = [
    siteConfig('ARONA_ROUTE_TRANSITION', true, CONFIG) ? MOTION_CSS.route : '',
    siteConfig('ARONA_TOC_INDICATOR', true, CONFIG) ? MOTION_CSS.toc : '',
    siteConfig('ARONA_CLICK_RIPPLE', true, CONFIG) ? MOTION_CSS.ripple : '',
    siteConfig('ARONA_HEADING_LINE', true, CONFIG) ? MOTION_CSS.heading : '',
    siteConfig('ARONA_TAG_FLOAT', true, CONFIG) ? MOTION_CSS.tagFloat : '',
    siteConfig('ARONA_POINTER_GLOW', true, CONFIG) ? MOTION_CSS.pointer : '',
    siteConfig('ARONA_READING_FLOW', true, CONFIG) ? MOTION_CSS.reading : '',
    siteConfig('ARONA_COUNTER_BREATH', true, CONFIG) ? MOTION_CSS.detail : '',
    siteConfig('ARONA_LINK_MICRO', true, CONFIG) ? MOTION_CSS.linkMicro : '',
    siteConfig('ARONA_NAV_STAGGER', true, CONFIG) ? MOTION_CSS.navStagger : '',
    siteConfig('ARONA_404_EGG', true, CONFIG) ? MOTION_CSS.egg404 : '',
    siteConfig('ARONA_TIMELINE_AXIS', true, CONFIG) ? MOTION_CSS.timeline : ''
  ].join('\n')

  /* 交互组件（命令面板 / 图片骨架）的样式同样按开关注入 */
  const uiCSS = [
    siteConfig('ARONA_COMMAND_PALETTE', true, CONFIG) ? UI_CSS.palette : '',
    siteConfig('ARONA_IMAGE_SHIMMER', true, CONFIG) ? UI_CSS.shimmer : ''
  ].join('\n')

  return <style jsx global>{`
    /* ==================================================================
       字体
       ================================================================== */
    @font-face {
      font-family: 'Resource Han Rounded CN';
      src: url('/arona/fonts/ResourceHanRoundedCN-Medium.woff2') format('woff2');
      font-weight: 500; font-style: normal; font-display: swap;
    }
    @font-face {
      font-family: 'Resource Han Rounded CN';
      src: url('/arona/fonts/ResourceHanRoundedCN-Bold.woff2') format('woff2');
      font-weight: 700; font-style: normal; font-display: swap;
    }
    @font-face {
      font-family: 'JetBrains Mono';
      src: url('/arona/fonts/JetBrainsMono-Regular.woff2') format('woff2');
      font-weight: normal; font-style: normal; font-display: swap;
    }
    @font-face {
      font-family: 'JetBrains Mono';
      src: url('/arona/fonts/JetBrainsMono-Italic.woff2') format('woff2');
      font-weight: normal; font-style: italic; font-display: swap;
    }

    /* ==================================================================
       颜色变量 —— 浅色 (vars.less :root)
       ================================================================== */
    #theme-arona {
      /* ==================================================================
         动效 token
         ------------------------------------------------------------------
         改之前全站散着 0.1s / 0.15s / 0.2s / 0.25s / 0.28s / 0.3s / 0.35s
         / 0.4s / 0.5s / 0.6s / 0.8s 共 11 种时长、6 种缓动写法，导致同一类
         交互在不同组件里手感不一致（比如「卡片浮升」在列表页是 0.5s、
         在标签云是 0.35s、在搜索结果是 0.5s all）。
         这里收敛成 3 档时长 + 3 条曲线，所有 transition / animation 引用变量：

           fast   160ms  颜色、描边这类「按下就要有反应」的微反馈
           base   260ms  悬停、展开、图标切换这类常规状态变化
           slow   420ms  卡片浮升、主题换肤这类有实体感的位移/大面积变色

           out    进场与位移：前快后慢，收尾干净
           inout  双向状态切换（展开 ↔ 收起）
           spring 需要「弹一下」的强调（开关、按钮按下）

         --transition-time / --transition-curve 保留为 base 档的别名，
         避免其他主题或组件里已有的引用断掉。
         ================================================================== */
      --arona-dur-fast: 160ms;
      --arona-dur-base: 260ms;
      --arona-dur-slow: 420ms;
      --arona-ease-out: cubic-bezier(0.22, 0.68, 0, 1);
      --arona-ease-inout: cubic-bezier(0.4, 0, 0.2, 1);
      --arona-ease-spring: cubic-bezier(0.34, 1.4, 0.64, 1);
      --transition-time: var(--arona-dur-base);
      --transition-curve: var(--arona-ease-inout);

      --theme-background-image: url('/arona/background.svg');

      --btn-hover: #33495d;
      --btn-background: #425c8b;
      --color-blue: #128afa;
      --font-color-gold: #ffe401;
      --font-color-grey: #4c5866;
      --icon-color: #466398;
      --blur-val: blur(15px);
      --general-background-color: #eaeff5;
      --foreground-color: #ffffff;
      --blue-shadow-color: 40, 135, 200;
      --wave-color1: rgba(234, 239, 245, 0.8);
      --wave-color2: rgba(234, 239, 245, 0.5);
      --pot-border-left: #c7e4f6;
      --dot: rgba(0, 0, 0, 0.2);
      --dot-active: #128afa;
      --infobox-background-initial: rgba(255, 255, 255, 0.1);
      --infobox-background-final: rgba(255, 255, 255, 0.5);
      --triangle-background: repeating-linear-gradient(60deg, rgba(190, 242, 255, 0.3), transparent 35px),
        repeating-linear-gradient(180deg, transparent, rgba(108, 230, 255, 0.3) 30px),
        repeating-linear-gradient(120deg, rgba(16, 179, 215, 0.3), transparent 46px);
      --img-brightness: brightness(100%);
      --welcome-text-color: var(--foreground-color);
      --welcome-text-shadow: 0 0 5px rgba(0, 0, 0, 0.8);
      --info-box-shadow: 0 8px 32px rgba(0, 0, 0, 0.2);
      --post-InnerBanner-color: white;
      --infobox-border-color: white;
      --downarrow-color: white;
      --content-opacity: 0.25;

      --deco1: url('/arona/icons/deco1.svg');
      --deco2: url('/arona/icons/deco2.svg');
      --icon-pinned: url('/arona/icons/icon-pinned.svg');
      --icon-tip: url('/arona/icons/icon-tip.svg');
      --icon-info: url('/arona/icons/icon-info.svg');
      --icon-warning: url('/arona/icons/icon-warning.svg');
      --icon-danger: url('/arona/icons/icon-danger.svg');

      /* 搜索对话框变量 */
      --search-dialog-bg: rgb(239, 239, 239);
      --search-dialog-header-bg: rgb(239, 242, 244);
      --search-dialog-border: rgb(213, 217, 219);
      --search-input-bg: rgb(230, 234, 235);
      --search-input-border: rgb(209, 213, 218);
      --search-list-bg: rgb(174, 193, 202);
      --search-item-bg: #fff;
      --search-item-shadow: rgba(69, 73, 78, 0.548);

      /* Endless647 未定义、被 TOC 等组件引用 */
      --color-text-primary: var(--font-color-grey);
      --color-text-secondary: var(--font-color-grey);
      --color-border: rgba(var(--blue-shadow-color), 0.2);

      /* ==================================================================
         Liquid Glass 材质 token（iOS 26 玻璃语法的 Web 等价物）
         ------------------------------------------------------------------
         blur + saturate  = 折射并提亮玻璃背后的内容
         tint / border    = 玻璃本体的厚度与边缘折射
         highlight        = 顶部内高光（玻璃最标志性的那道亮边）
         shadow           = 浮起层次，避免和背景糊成一片
         深色模式在下方覆盖同一组变量，组件样式不用写两套。
         ================================================================== */
      /* 通透棱镜档（明亮再提透）：tint 再降一档让背后内容更透出，
         blur 略升把透出的内容虚化得更柔，避免"透但乱"。
         对比度不靠高 tint，而靠 --glass-prism 边缘色散 +
         --glass-iridescent 极薄虹彩，把"玻璃感"从面转移到边。 */
      --glass-blur: 34px;
      --glass-saturate: 2.2;
      --glass-tint: rgba(255, 255, 255, 0.22);
      --glass-tint-strong: rgba(255, 255, 255, 0.46);
      /* 导航专用玻璃：tint 比全局 strong 更低、blur 略强。导航横跨整个
         视口顶部，背后 banner 图案最该被透出；降 tint 让图案明显透出来
         （"玻璃感"来自透出的内容），而不是靠高不透明度糊成实心块。 */
      --glass-nav-tint: rgba(255, 255, 255, 0.34);
      --glass-nav-blur: 38px;
      --glass-border: rgba(255, 255, 255, 0.78);
      --glass-highlight: rgba(255, 255, 255, 0.95);
      --glass-sheen: rgba(255, 255, 255, 0.78);
      --glass-shadow: rgba(40, 135, 200, 0.3);
      --glass-accent: rgba(66, 92, 139, 0.62);
      --glass-accent-hover: rgba(51, 73, 93, 0.8);
      /* 棱镜色散：白光经玻璃边缘分成青/品红/淡金三色。
         只贴在边（inset 错位），中间文字区完全不受影响。 */
      --glass-prism: inset 2px 0 0 -1px rgba(96, 214, 255, 0.42),
                     inset -2px 0 0 -1px rgba(255, 132, 214, 0.38),
                     inset 0 -1px 0 -1px rgba(255, 206, 128, 0.35);
      /* 虹彩薄膜：极淡的多色斜向渐变，叠在 tint 上做出棱镜反光 */
      --glass-iridescent: linear-gradient(115deg, rgba(120, 210, 255, 0.10) 0%, rgba(180, 150, 255, 0.07) 32%, rgba(255, 170, 210, 0.06) 60%, rgba(255, 220, 150, 0.05) 100%);
      /* 抽屉专用玻璃：菜单浮在 banner 大字之上。
         早先用 0.99 实底压字，是因为 nav 的 backdrop-filter 会创建 backdrop
         root，把菜单的模糊采样域限制在 nav 内、够不到 banner——再高的 blur
         也糊不掉大字，只能靠不透明度硬压，观感像一块实板（"透明度不足"）。
         现在把 nav 的毛玻璃移到 ::before 伪元素（见全局定义），nav 本体不再
         创建 backdrop root，菜单 blur 能直接作用于 banner，20px 弱毛玻璃
         即可把大字糊成不可读柔色块，底色 0.47：背后色块高度透出、弱毛玻璃
         质感，菜单文字依旧清晰。nav 玻璃常驻不变，展开前后零突变。 */
      --glass-drawer-bg: rgba(250, 252, 255, 0.47);
      --glass-drawer-blur: 20px;
      --glass-drawer-saturate: 1.4;
      /* 液态玻璃准则 · 新增材质 token（浅色档）
         导航/汉堡共用同一组变量，深色档在下方覆盖同名变量即可，组件零改动。 */
      /* 抽屉 squircle 图标底：极淡白渐变 + 内高光 + 底暗角，参考 iOS 图标的玻璃底座 */
      --glass-icon-bg: linear-gradient(145deg, rgba(255, 255, 255, 0.55), rgba(255, 255, 255, 0.12));
      --glass-icon-border: rgba(255, 255, 255, 0.7);
      --glass-icon-highlight: rgba(255, 255, 255, 0.9);
      --glass-icon-shadow: rgba(40, 135, 200, 0.28);
      --glass-icon-color: var(--color-blue);
      /* 明度分层的细分隔线（准则：白亮主文 + 灰副文 + 极细分隔线） */
      --glass-divider: rgba(255, 255, 255, 0.55);
      /* squircle 连续圆角：面板 22px、图标 26%，成套出现 */
      --glass-panel-radius: 22px;
      --glass-icon-radius: 26%;
    }

    /* ==================================================================
       颜色变量 —— 深色 (vars.less html[theme='dark'])
       ================================================================== */
    html.dark #theme-arona,
    html[theme='dark'] #theme-arona {
      --theme-background-image: url('/arona/background_dark.svg');

      --btn-hover: #797995;
      --btn-background: #5c5c76bf;
      --color-blue: #705781;
      --font-color-gold: #cfc6ff;
      --font-color-grey: #c8c8dc;
      --icon-color: #9d7cd8;
      --blur-val: blur(8px);
      --general-background-color: #0f0f16;
      --foreground-color: #1f1f2c;
      --blue-shadow-color: 147, 113, 207;
      --wave-color1: rgba(30, 30, 50, 0.604);
      --wave-color2: rgba(21, 21, 28, 0.384);
      --pot-border-left: rgba(135, 112, 210, 0.687);
      --dot: rgba(150, 149, 149, 0.2);
      --dot-active: #624398;
      --infobox-background-initial: rgba(32, 27, 38, 0.6);
      --infobox-background-final: rgba(32, 29, 42, 0.9);
      --triangle-background: repeating-linear-gradient(60deg, rgba(158, 124, 216, 0.15), transparent 35px),
        repeating-linear-gradient(180deg, transparent, rgba(157, 124, 216, 0.08) 30px),
        repeating-linear-gradient(120deg, rgba(157, 124, 216, 0.08), transparent 46px);
      --img-brightness: brightness(80%);
      --welcome-text-color: #dcdce2;
      --welcome-text-shadow: 0 0 5px rgba(79, 45, 138, 0.4);
      --info-box-shadow: 0 8px 32px rgba(0, 0, 0, 0.4);
      --post-InnerBanner-color: #d9ddecef;
      --infobox-border-color: #2c2c39b5;
      --downarrow-color: rgba(255, 255, 255, 0.597);
      --content-opacity: 0.1;

      --deco1: url('/arona/icons/deco1_dark.svg');
      --deco2: url('/arona/icons/deco2_dark.svg');
      --icon-pinned: url('/arona/icons/icon-pinned_dark.svg');
      --icon-tip: url('/arona/icons/icon-tip_dark.svg');
      --icon-info: url('/arona/icons/icon-info_dark.svg');
      --icon-danger: url('/arona/icons/icon-danger_dark.svg');

      --search-dialog-bg: #1f1f2c;
      --search-dialog-header-bg: #2a2a3a;
      --search-dialog-border: #383852;
      --search-input-bg: #2a2a3a;
      --search-input-border: #383852;
      --search-list-bg: #2a2a3a;
      --search-item-bg: #1f1f2c;
      --search-item-shadow: rgba(0, 0, 0, 0.5);

      /* Liquid Glass 通透棱镜档 —— 深色 tint 同步再降一档，冷紫折射保留 */
      --glass-blur: 30px;
      --glass-saturate: 2.1;
      --glass-tint: rgba(38, 32, 54, 0.36);
      --glass-tint-strong: rgba(48, 40, 66, 0.54);
      /* 导航专用玻璃：深色 banner 本身很暗，若再叠 0.54 的深紫 tint 会糊成
         实心块、玻璃质感全无。降到 0.34 让背后三角纹路透出，blur 升到 36px
         把透出的内容虚化得更柔——深浅主题都能看出"透"，而非实心色板。 */
      --glass-nav-tint: rgba(44, 37, 61, 0.34);
      --glass-nav-blur: 36px;
      --glass-border: rgba(190, 160, 240, 0.5);
      --glass-highlight: rgba(210, 185, 250, 0.78);
      --glass-sheen: rgba(190, 160, 240, 0.62);
      --glass-shadow: rgba(0, 0, 0, 0.55);
      --glass-accent: rgba(92, 92, 118, 0.66);
      --glass-accent-hover: rgba(121, 121, 149, 0.82);
      /* 深色棱镜色散：深底上用更亮的青/品红才看得见彩边 */
      --glass-prism: inset 2px 0 0 -1px rgba(110, 226, 255, 0.5),
                     inset -2px 0 0 -1px rgba(255, 150, 226, 0.46),
                     inset 0 -1px 0 -1px rgba(222, 196, 255, 0.4);
      --glass-iridescent: linear-gradient(115deg, rgba(120, 220, 255, 0.09) 0%, rgba(186, 150, 255, 0.08) 32%, rgba(255, 160, 220, 0.07) 60%, rgba(230, 205, 255, 0.06) 100%);
      --glass-drawer-bg: rgba(30, 26, 44, 0.47);
      --glass-drawer-blur: 20px;
      --glass-drawer-saturate: 1.4;
      /* 液态玻璃准则 · 新增材质 token（深色档覆盖）——冷紫折射保留，深底上提亮边 */
      --glass-icon-bg: linear-gradient(145deg, rgba(190, 160, 240, 0.32), rgba(120, 100, 160, 0.16));
      --glass-icon-border: rgba(190, 160, 240, 0.55);
      --glass-icon-highlight: rgba(210, 185, 250, 0.7);
      --glass-icon-shadow: rgba(0, 0, 0, 0.5);
      --glass-icon-color: var(--font-color-gold);
      --glass-divider: rgba(190, 160, 240, 0.28);
      --glass-panel-radius: 22px;
      --glass-icon-radius: 26%;
    }

    /* ==================================================================
       基础样式 (index.less body / a / button / ...)
       ================================================================== */
    #theme-arona {
      display: flex;
      flex-direction: column;
      min-height: 100vh;
      position: relative;
      font-family: 'Resource Han Rounded CN', 'PingFang SC', 'Microsoft YaHei', sans-serif;
      text-align: left;
      background-image: var(--theme-background-image);
      background-color: var(--general-background-color);
      background-size: cover;
      background-repeat: no-repeat;
      background-position: center;
      background-attachment: fixed;
      /* 用 clip 而不是 hidden：hidden 会创建滚动容器，导致内部 sticky 导航失效 */
      overflow-x: clip;
      color: var(--font-color-grey);
      /* background-image 是 url()，本来就不参与插值，列在 transition 里
         除了让浏览器每帧多做一次属性比对没有任何作用，删掉。
         只留真正会变的底色与文字色。 */
      transition:
        background-color var(--arona-dur-slow) var(--arona-ease-inout),
        color var(--arona-dur-slow) var(--arona-ease-inout);
      font-size: 20px;
      font-weight: 500;
      line-height: 1.7;
    }

    /* 用 :where() 把 ID 的权重归零，保持与 Endless647 原始 less 相同的层叠优先级
       （否则 #theme-arona a 会盖掉所有组件内基于 class 的链接样式） */
    :where(#theme-arona) a {
      color: var(--color-blue);
      text-decoration: none;
      transition: color var(--transition-time) var(--transition-curve);
    }
    :where(#theme-arona) a:hover { color: var(--btn-hover); }

    :where(#theme-arona) button {
      font-family: inherit;
      cursor: pointer;
      border: none;
      outline: none;
      background: var(--btn-background);
      color: white;
      padding: 0.5rem 1rem;
      border-radius: 6px;
      /* 原来是 transition: all —— 按钮上会变的东西就这几样，
         写全了比 all 快：浏览器不必对 padding/font-size 之类的继承属性
         也逐帧做 diff，也不会误伤将来加进来的布局属性。 */
      transition:
        background-color var(--arona-dur-fast) var(--arona-ease-inout),
        color var(--arona-dur-fast) var(--arona-ease-inout),
        transform var(--arona-dur-base) var(--arona-ease-out),
        box-shadow var(--arona-dur-base) var(--arona-ease-out);
    }
    :where(#theme-arona) button:hover { background: var(--btn-hover); transform: translateY(-1px); }

    #theme-arona ::selection {
      background: rgba(var(--blue-shadow-color), 0.3);
      color: var(--font-color-grey);
    }

    #theme-arona hr {
      border: none;
      height: 1px;
      background: linear-gradient(90deg, transparent, rgba(var(--blue-shadow-color), 0.3), transparent);
      margin: 2rem 0;
    }

    /* 滚动条 */
    #theme-arona ::-webkit-scrollbar { width: 8px; height: 8px; }
    #theme-arona ::-webkit-scrollbar-thumb {
      border-radius: 8px;
      background-color: rgba(var(--blue-shadow-color), 0.5);
    }
    #theme-arona ::-webkit-scrollbar-thumb:hover {
      background-color: rgba(var(--blue-shadow-color), 0.8);
    }
    #theme-arona ::-webkit-scrollbar-track { background: transparent; }

    /* 通用容器 */
    .arona-container {
      max-width: 1200px;
      width: calc(100% - 48px);
      margin: 0 auto;
      box-sizing: border-box;
    }
    @media (max-width: 768px) {
      .arona-container { width: calc(100% - 24px); }
    }

    /* ==================================================================
       Header —— 玻璃导航 (Header.astro)
       ================================================================== */
    .arona-header {
      height: 75vh;
      min-height: 75vh;
      position: relative;
      z-index: 100;
      pointer-events: none; /* 让 75vh 区域不挡 Banner 的鼠标事件 */
    }
    .arona-header.postViewer { height: 50vh; min-height: 50vh; }

    .arona-header nav {
      pointer-events: auto;
      display: flex;
      align-items: center;
      /* 整体居中：LOGO / 菜单 / 动作区作为一个组停在导航栏正中。
         原先这里是 space-between（LOGO 贴左、按钮贴右），按用户要求改为居中。
         注意 center 与 space-between 的一个真实差异：内容超宽时
         space-between 把溢出挤到右侧之外，center 则向两侧同时溢出 ——
         但 .menu 有 min-width:0 + 溢出时内部横向滚动（见 .menu-scroll），
         LOGO 与动作区都是 flex-shrink:0 的定宽，组宽永远缩得回来，
         不会出现两侧溢出。 */
      justify-content: center;
      position: sticky;
      top: 0;
      height: 72px;
      z-index: 100;
      box-sizing: border-box;
      padding: 0 16px;
      border-radius: 0 0 32px 32px;
      border-bottom: solid 2px var(--foreground-color);
      border-left: solid 2px var(--foreground-color);
      border-right: solid 2px var(--foreground-color);
      /* 玻璃材质与主标题模块（.arona-info-box）对齐：统一走同一组 --glass
         token + 虹彩层 --glass-iridescent，材质语言全站一致。差异只在"透光度"：
         导航横跨 banner 顶部，须透出背后图案，故 tint 用更透的 --glass-nav-tint
         并保留三角纹路；主标题压在大字上，用更强的 --glass-tint-strong。
         材质相同、透明度按场景微调——不是简单照搬不透明度。 */
      background: var(--glass-iridescent), linear-gradient(0.25turn, transparent, var(--glass-nav-tint) 25%), var(--triangle-background);
      /* 毛玻璃放在 ::before 伪元素上，而不是 nav 本体。
         原因：backdrop-filter 会让元素成为 backdrop root，把它后代的
         backdrop-filter 采样域锁死在自身范围内。移动端抽屉菜单是 nav 的
         后代，若 nav 带 backdrop-filter，菜单的模糊就够不到下方的 banner
         大字（实测 blur 160px 都糊不掉，只能靠高不透明度硬压）。
         把毛玻璃移到伪元素后：① nav 本体不再创建 backdrop root → 菜单能
         独立采样 banner 大字并糊成柔色块；② 导航玻璃质感由伪元素照常提供，
         展开前后完全一致，不需要「展开时解除 nav 模糊」那套切换（那套正是
         用户反复反馈的「展开汉堡后导航栏突然改变」的根因）。 */
      box-shadow:
        0 0 8px rgba(var(--blue-shadow-color), 0.8),
        0 6px 20px -8px var(--glass-shadow),
        var(--glass-prism),
        inset 0 0 0 1px var(--glass-border),
        /* 准则法则2「厚度做在边」：底缘双高光——1px 主亮边 + 2px 柔光晕，
           模拟玻璃切割面的厚度，不碰 tint 保持背后 banner 透出。 */
        inset 0 -1px 0 var(--glass-highlight),
        inset 0 -3px 6px -3px var(--glass-sheen);
    }
    .arona-header nav::before {
      content: '';
      position: absolute;
      inset: 0;
      z-index: -1;
      pointer-events: none;
      /* 关键：继承 nav 的圆角（0 0 32px 32px）。此前伪元素是直角矩形，
         铺满 inset:0 后在 nav 底部两个圆角处溢出，露出直角玻璃 → 视觉上
         "边缘错位"。inherit 后玻璃严格贴合 nav 圆角，边缘不再露出。 */
      border-radius: inherit;
      /* 与主标题模块同款：blur/saturate 走全局 --glass token，材质语言统一 */
      -webkit-backdrop-filter: blur(var(--glass-blur)) saturate(var(--glass-saturate));
      backdrop-filter: blur(var(--glass-blur)) saturate(var(--glass-saturate));
    }
    /* 右侧动作区（ThemeToggle + 汉堡 + 下拉面板，见 Header.js）。
       height:100% 是为了让下拉面板的 top:100% 正好落在 nav 底边
       （容器若只有 32px 高，面板会探进导航栏里 20px）；
       position:relative 是给绝对定位的面板当包含块，让它跟着汉堡走。 */
    .arona-header .nav-actions {
      position: relative;
      display: flex;
      align-items: center;
      height: 100%;
      flex-shrink: 0;
      /* 原先 6px，三个按钮（搜索/主题/汉堡）挤在一起显得局促；
         先放宽到 10px，用户仍反馈图标太密，进一步到 14px 给每个动作区
         充足呼吸空间。窄屏（≤400px）由下方媒体查询单独收紧到 10px 防溢出。 */
      gap: 14px;
    }
    .arona-header .logo { display: flex; align-items: center; height: 100%; cursor: pointer; }
    .arona-header .logo a { display: flex; align-items: center; height: 100%; }
    .arona-header .logo img { height: 32px; width: auto; min-width: 32px; filter: drop-shadow(0 0 8px #328cfa); }

    /* .menu 与 ul 都不能有 overflow。
       子菜单（.sub-menu）是绝对定位、挂在 li 上，而 li 是 ul 的子元素。
       CSS 规定 overflow-x/y 任一非 visible 时，另一项的 visible 会被算成 auto，
       于是 ul 变成裁切容器、把子菜单裁在菜单栏高度内
       （实测「往期整理」的三个子菜单被限制在菜单栏里，命中测试全部落在容器上）。
       把滚动从 .menu 挪到 ul 也无效 —— li 在 ul 内，同样被裁。

       最终方案：两处都不设 overflow，窄屏需要横向滚动时
       由 Header.js 实测 scrollWidth > clientWidth 后给 ul 加
       .menu-scroll 类，只在真正溢出时才启用（见下方 .menu-scroll 规则）。 */
    .arona-header .menu {
      -webkit-overflow-scrolling: touch;
      margin: 0 24px;
      padding: 0;
      /* flex 子项需允许收缩，否则菜单总宽会挤走 logo 与汉堡按钮 */
      min-width: 0;
      /* 给下方 .menu-scroll-hint 的 ::after 当包含块 —— span 是行内元素，
         不设 position:relative 的话绝对定位会一路向上找到 nav，
         提示条就钉死在导航栏右缘（顶栏居中后那里已经不是菜单边缘了）。 */
      position: relative;
    }
    /* 仅在实测溢出时（Header.js 加 .menu-scroll）才成为滚动容器。
       代价是子菜单重新被裁（见下方 .menu-scroll 下的降级规则）。 */
    .arona-header .menu ul.menu-scroll {
      overflow-x: auto;
      scrollbar-width: none;
      -ms-overflow-style: none;
    }
    .arona-header .menu ul.menu-scroll::-webkit-scrollbar { display: none; }
    /* menu-scroll 时子菜单常驻缩进会把 li 撑高（父项 + 三个子项 ≈ 170px），
       而 nav 写死 height: 72px + align-items: center ——
       li 超出后上下各溢出约 48px，顶部那项直接跑到视口外看不见。
       所以这状态下 nav 改为内容驱动高度、子项顶对齐，
       让 nav 自己撑高到容纳整棵菜单。

       注意：此规则只对「宽屏但菜单放不下」生效（如 700~1000px）。
       ≤768px 走下面的移动端抽屉（.menu-drawer-open），
       抽屉是 fixed 覆盖层、不参与 nav 布局，nav 高度不受影响。 */
    .arona-header:has(.menu ul.menu-scroll) nav {
      height: auto;
      min-height: 72px;
      padding-top: 8px;
      padding-bottom: 8px;
    }
    .arona-header .menu ul.menu-scroll { align-items: flex-start; }
    /* 菜单横向溢出提示（.menu-scroll-hint 由 Header.js 依据
       scrollWidth > clientWidth 实测后加在 .menu 上）。

       实现位置的取舍：
         · 放在 ul 内不行 —— 绝对定位会随横向滚动内容一起移动，滑到哪它跟到哪；
         · 放在 nav 上（:has() 选择）曾是旧方案，但提示条位置只能写死
           right:52px，那是「space-between 布局下菜单右缘紧贴汉堡左侧」
的推算值；顶栏改为整体居中后菜单右缘不再贴汉堡，写死的位置会脱锚。
       所以最终画在 .menu 的 ::after 上：.menu 已设 position:relative，
       而 ul（溢出时才是滚动容器）作为块级子元素撑满 .menu 的内容宽，
       两者右缘重合 —— right:0 恰好是滚动视口的右缘，菜单滑动时
       提示条不动，位置与菜单边缘严格对齐，且不依赖 :has()。 */
    .arona-header .menu.menu-scroll-hint::after {
      content: '';
      position: absolute;
      right: 0;
      top: 50%;
      transform: translateY(-50%);
      width: 3px;
      height: 18px;
      border-radius: 2px;
      background: var(--color-blue);
      opacity: 0.5;
      pointer-events: none;
    }
    .arona-header .menu ul {
      display: flex;
      align-items: center;
      justify-content: flex-start;
      padding-left: 0;
      margin: 0;
      list-style: none;
      white-space: nowrap;
      gap: clamp(16px, 4vw, 64px);
      /* 刻意不设 overflow：会让子菜单被裁（见上方注释）。
         横向滚动由 .menu-scroll 类按需启用。 */
      flex-shrink: 1;
      min-width: 0;
    }
    .arona-header .menu li { margin: 0; flex-shrink: 0; }
    .arona-header .menu li a {
      display: block;
      padding: 10px 16px;
      border-radius: 8px;
      font-size: 20px;
      font-weight: bold;
      color: var(--font-color-grey);
      text-decoration: none;
      /* 原来是 all 0.5s + transform 0.8s —— 两处问题：
         ① all 把 padding / font-size 也算进去；
         ② 位移用了 0.8s，比同页任何其他 hover 都慢一倍多，
            鼠标扫过一排菜单时会「追手」。统一到 base 档。 */
      transition:
        color var(--arona-dur-base) var(--arona-ease-inout),
        background-color var(--arona-dur-base) var(--arona-ease-inout),
        transform var(--arona-dur-base) var(--arona-ease-out);
    }
    .arona-header .menu li a:hover {
      color: var(--font-color-gold);
      background-color: var(--btn-background);
      transform: translateY(-2px);
    }
    .arona-header .menu li a.active { font-weight: bold; }

    /* 带子菜单的父项（如 Notion 的「往期整理」） */
    .arona-header .menu li.has-sub { position: relative; }
    /* 子菜单展开按钮：桌面端 hover 展开由 CSS 负责，按钮完全隐藏，
       父项 <a> 保持为可直接跳转的链接。只有移动端抽屉里才显示
       （规则在下方媒体查询中），避免把父项 click 拦成「只展开不跳转」。 */
    .arona-header .menu li.has-sub > .sub-toggle { display: none; }
    .arona-header .menu li.has-sub > a { display: flex; align-items: center; gap: 6px; }
    .arona-header .menu li.has-sub > a .sub-arrow {
      font-size: 12px;
      transition: transform var(--arona-dur-base) var(--arona-ease-inout);
    }
    .arona-header .menu li.has-sub:hover > a .sub-arrow { transform: rotate(90deg); }
    .arona-header .menu li.has-sub > .sub-menu {
      position: absolute;
      top: calc(100% - 4px);
      left: 50%;
      transform: translateX(-50%) translateY(6px);
      min-width: 168px;
      padding: 6px;
      list-style: none;
      margin: 0;
      gap: 2px;
      flex-direction: column;
      background-color: var(--foreground-color);
      border: solid 2px var(--foreground-color);
      border-radius: 16px;
      box-shadow: 0 0 8px rgba(var(--blue-shadow-color), 0.8);
      opacity: 0;
      visibility: hidden;
      pointer-events: none;
      transition: opacity var(--arona-dur-fast) var(--arona-ease-inout), transform var(--arona-dur-base) var(--arona-ease-out), visibility var(--arona-dur-fast);
      z-index: 130;
    }
    .arona-header .menu li.has-sub:hover > .sub-menu,
    .arona-header .menu li.has-sub:focus-within > .sub-menu {
      opacity: 1;
      visibility: visible;
      pointer-events: auto;
      transform: translateX(-50%) translateY(0);
    }
    .arona-header .menu li.has-sub > .sub-menu li a {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 8px 12px;
      border-radius: 10px;
      font-size: 15px;
      font-weight: normal;
      white-space: nowrap;
      text-align: left;
    }
    .arona-header .menu li.has-sub > .sub-menu li a .sub-icon { font-size: 13px; }

    /* 触屏宽屏（>768px、无 hover，如 iPad 横屏 / 触屏笔记本）：
       子菜单不能常驻展开——那会强制摊开、遮挡 banner、挤压导航。
       改为点击展开：父项 <a> 仍是可直接跳转的链接，旁边独立显示 .sub-toggle
       箭头按钮，点它给 li 加 .sub-expanded（Header.js 的 state）才展开浮层；
       点父项文字照常跳转，点外部 / Esc 收起（Header.js 统一处理）。
       移动端 ≤768px 走下方抽屉 + accordion，样式由抽屉规则完整接管。 */
    @media (hover: none) and (min-width: 769px) {
      .arona-header .menu li.has-sub > a { padding-right: 36px; box-sizing: border-box; }
      .arona-header .menu li.has-sub > .sub-toggle {
        display: flex;
        position: absolute;
        right: -8px;
        top: 50%;
        transform: translateY(-50%);
        /* 44×44 命中区符合 iOS 触控标准，视觉箭头仍只有 12px，
           多余空间是透明 padding，不挤占父项文字 */
        width: 44px;
        height: 44px;
        align-items: center;
        justify-content: center;
        padding: 0;
        border: 0;
        background: transparent;
        color: inherit;
        cursor: pointer;
        z-index: 2;
      }
      .arona-header .menu li.has-sub > a .sub-arrow { display: none; }
      .arona-header .menu li.has-sub > .sub-toggle i {
        display: inline-block;
        transition: transform var(--arona-dur-base) var(--arona-ease-inout);
      }
      .arona-header .menu li.has-sub.sub-expanded > .sub-toggle i { transform: rotate(180deg); }
      /* 关键：触屏点按父项会产生 sticky :hover / :focus-within，若不覆盖
         桌面那套 hover 展开规则，点父项跳转的同时子菜单会误展开。
         这里显式让 hover/focus-within 态回到收起值，只有 .sub-expanded 能开。 */
      .arona-header .menu li.has-sub:hover > .sub-menu,
      .arona-header .menu li.has-sub:focus-within > .sub-menu {
        opacity: 0;
        visibility: hidden;
        pointer-events: none;
        transform: translateX(-50%) translateY(6px);
      }
      .arona-header .menu li.has-sub:hover > a .sub-arrow { transform: none; }
      .arona-header .menu li.has-sub.sub-expanded > .sub-menu,
      .arona-header .menu li.has-sub.sub-expanded:hover > .sub-menu,
      .arona-header .menu li.has-sub.sub-expanded:focus-within > .sub-menu {
        opacity: 1;
        visibility: visible;
        pointer-events: auto;
        transform: translateX(-50%) translateY(0);
      }
    }

    .arona-header .hamburger {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      /* 触控目标 44×44px（WCAG 2.5.5），视觉三条杠仍是精致的细线 */
      min-width: 44px;
      width: 44px;
      height: 44px;
      cursor: pointer;
      background: transparent;
      border: none;
      outline: none;
      padding: 0;
      -webkit-tap-highlight-color: transparent;
    }
    .arona-header .hamburger .line {
      display: block;
      width: 22px;
      height: 2.5px;
      border-radius: 3px;
      background-color: var(--font-color-grey);
      margin-bottom: 5px;
      transform-origin: center;
      /* 只做位移/旋转/缩放/淡出，全是合成属性。
         指数缓动让三条杠变 X 的过程干净利落；380ms→180ms 提速跟手。 */
      transition:
        transform 180ms cubic-bezier(0.16, 1, 0.3, 1),
        opacity 120ms ease-out;
    }
    .arona-header .hamburger .line:last-child { margin-bottom: 0; }
    .arona-header .hamburger.active .line:nth-child(1) { transform: translateY(7.5px) rotate(45deg); }
    .arona-header .hamburger.active .line:nth-child(2) { opacity: 0; transform: scaleX(0.2); }
    .arona-header .hamburger.active .line:nth-child(3) { transform: translateY(-7.5px) rotate(-45deg); }
    /* 手指按下时轻微收缩，给出即时反馈（80ms 内感知为「瞬间」） */
    .arona-header .hamburger:active .line { transform: scaleX(0.7); }
    .arona-header .hamburger.active:active .line:nth-child(1) { transform: translateY(7.5px) rotate(45deg) scale(0.9); }
    .arona-header .hamburger.active:active .line:nth-child(3) { transform: translateY(-7.5px) rotate(-45deg) scale(0.9); }

    /* ==================================================================
       专门的深浅色切换按钮（components/ThemeToggle.js）
       ------------------------------------------------------------------
       放在汉堡按钮左边，一步换主题，不再埋在下拉面板的 select 里。

       图标用**内联 SVG** 而不是 FontAwesome：FA 加载失败时图标宽度为 0、
       布局会跟着塌（这个坑在 .sub-arrow 上已经踩过一次，见上面注释）。

       两个图标都常驻 DOM，显隐完全由 <html> 的类决定，不依赖 JS state：
       _document.js 的内联脚本在首屏绘制前就把 dark/light 设好了，
       所以图标从第一帧就是对的；JS 只负责点击后的写值与 aria-label。
       ================================================================== */
    .arona-header .theme-toggle {
      position: relative;
      display: flex;
      align-items: center;
      justify-content: center;
      /* 窄屏下 menu 是 fixed、logo 与两个按钮要能共存，不允许被压缩 */
      flex-shrink: 0;
      width: 32px;
      height: 32px;
      min-width: 32px;
      /* 与汉堡的 6px 间距由 .nav-actions 的 gap 负责。
         原先这里写 margin-left:auto 把动作组推到最右（nav 当年是
         space-between）；顶栏改整体居中后auto 会把组重新推偏，必须去掉。 */
      margin-right: 0;
      padding: 0;
      border: none;
      border-radius: 50%;
      background: transparent;
      color: var(--font-color-grey);
      cursor: pointer;
      outline: none;
      transition:
        background-color var(--arona-dur-fast) var(--arona-ease-inout),
        color var(--arona-dur-fast) var(--arona-ease-inout),
        transform var(--arona-dur-base) var(--arona-ease-out);
    }
    .arona-header .theme-toggle:hover {
      background-color: rgba(var(--blue-shadow-color), 0.18);
      color: var(--color-blue);
      transform: translateY(-1px);
    }
    .arona-header .theme-toggle:active { transform: translateY(0) scale(0.92); }
    .arona-header .theme-toggle svg {
      position: absolute;
      width: 18px;
      height: 18px;
      transition:
        opacity var(--arona-dur-fast) var(--arona-ease-inout),
        transform var(--arona-dur-base) var(--arona-ease-spring);
    }
    /* 默认（<html> 类还没就位的那一两帧）显示月亮 —— 与 blog.config 里
       APPEARANCE 的默认值一致，避免亮/暗图标闪一下。 */
    .arona-header .theme-toggle .icon-sun { opacity: 0; transform: rotate(-90deg) scale(0.4); }
    .arona-header .theme-toggle .icon-moon { opacity: 1; transform: rotate(0deg) scale(1); }
    /* 深色 → 显示太阳（点它去浅色）；浅色 → 显示月亮（点它去深色） */
    html.dark .arona-header .theme-toggle .icon-sun,
    html[theme='dark'] .arona-header .theme-toggle .icon-sun {
      opacity: 1;
      transform: rotate(0deg) scale(1);
    }
    html.dark .arona-header .theme-toggle .icon-moon,
    html[theme='dark'] .arona-header .theme-toggle .icon-moon {
      opacity: 0;
      transform: rotate(90deg) scale(0.4);
    }
    html.light .arona-header .theme-toggle .icon-moon,
    html[theme='light'] .arona-header .theme-toggle .icon-moon {
      opacity: 1;
      transform: rotate(0deg) scale(1);
    }
    html.light .arona-header .theme-toggle .icon-sun,
    html[theme='light'] .arona-header .theme-toggle .icon-sun {
      opacity: 0;
      transform: rotate(-90deg) scale(0.4);
    }

    /* 主题切换时的颜色过渡：点击时给 <html> 挂一个短命的 .arona-theme-anim，
       过渡跑完后由 JS 摘掉。只过渡 background-color / border-color / color，
       不碰 background 简写 —— 简写会把背景图一起重置掉。
       时长统一到 slow 档（420ms），与圆形揭幕的 0.6s 处在同一个节奏上：
       原来这里 0.35s、卡片 0.5s、侧栏 0.4s，揭幕到不同元素时颜色快慢不一，
       圆边扫过去能看到「这张卡先变、那张后变」的错位。 */
    html.arona-theme-anim #theme-arona,
    html.arona-theme-anim .arona-header nav {
      transition:
        background-color var(--arona-dur-slow) var(--arona-ease-inout),
        border-color var(--arona-dur-slow) var(--arona-ease-inout),
        color var(--arona-dur-slow) var(--arona-ease-inout),
        /* 这条规则特异性高于 nav 的常规 transition，换肤的 420ms 里
           若不把 transform/opacity 继续列上，此刻滚动收起会硬跳。
           时长/曲线与常规规则保持一致（此前 opacity 用 fast+ease-inout，
           与 transform 不同步、收起偶有分段顿挫，现统一到 base+ease-out）。 */
        transform var(--arona-dur-base) var(--arona-ease-out),
        opacity var(--arona-dur-base) var(--arona-ease-out);
    }
    /* 卡片类表面也要跟着变色，否则圆形揭幕 revealing 到它们时颜色是硬跳的。
       做法上的取舍：不新建 transition 列表，而是**沿用各表面自己的
       transition 时长/曲线**，只在末尾追加 background-color ——
       这样 hover 浮升（transform）的手感与平时完全一致，
       不会出现「切换主题的几百毫秒内 hover 变成硬跳」的副作用。
       类摘掉后各表面回到自己的规则，无残留。 */
    html.arona-theme-anim .arona-post-card {
      transition:
        transform var(--arona-dur-slow) var(--arona-ease-out),
        border-left-color var(--arona-dur-slow) var(--arona-ease-inout),
        background-color var(--arona-dur-slow) var(--arona-ease-inout);
    }
    html.arona-theme-anim .arona-sidebar .arona-side-card,
    html.arona-theme-anim .arona-footer,
    html.arona-theme-anim .arona-dropdown .menu-content {
      transition:
        background-color var(--arona-dur-slow) var(--arona-ease-inout),
        border-color var(--arona-dur-slow) var(--arona-ease-inout),
        color var(--arona-dur-slow) var(--arona-ease-inout);
    }

    /* ==================================================================
       主题切换的「圆形揭幕」（View Transitions API）
       ------------------------------------------------------------------
       ThemeToggle.js 在点击时调 document.startViewTransition()，浏览器给
       旧页面、新页面各拍一张位图叠到顶层，我们只控制「新页面露出多少」：
         ::view-transition-old(root)   旧页面，**不参与动画**，一直铺在下面
         ::view-transition-new(root)   新页面，按 circle(0) → circle(R) 裁开

       圆心与半径由 JS 写进 <html> 的 --arona-reveal-x/y/r（自定义属性会
       被过渡伪元素继承），关键帧里就不用塞内联样式。
       html.arona-theme-switching 是「过渡进行中」的标记，作用有三个：
         · 关掉 #theme-arona 自身 500ms 的背景/颜色过渡 —— 否则新快照会拍在
           浅→深的中间色上，圆里是一片灰；
         · 关掉切换按钮图标的过渡 —— 快照是静止位图，图标若正在旋转淡出，
           会整段动画冻结成「月亮叠着太阳」的糊影；
         · 过渡结束由 JS 摘掉（连点时按序号判断，不会误摘新过渡的类）。

       为什么不沿用「全屏遮罩复制旧背景 + transform: scale」：
       clip 半径取「点击点到最远视口角」，这个圆恒大于整个视口矩形，裁剪
       边界永远在盒子外面 —— 遮罩实际一直是**矩形**，scale 缩小时就是一块
       矩形往按钮里缩，不是圆形揭幕（已由截图实证）；而且遮罩只复制了背景，
       页面文字在点击瞬间就换成新主题了，圆里是一块没有内容的底色。
       View Transitions 叠的是两帧真实页面：旧内容一直在，圆边扫过才换，
       成本还更低（两张静态位图 + 一个 clip-path 动画，不重绘页面）。
       ================================================================== */
    html.arona-theme-switching::view-transition-old(root),
    html.arona-theme-switching::view-transition-new(root) {
      /* 默认的交叉淡入淡出关掉：旧的必须一直可见，新的只由 clip 决定露出多少。
         mix-blend-mode 归位，避免两层叠加把颜色提亮。 */
      animation: none;
      mix-blend-mode: normal;
    }
    html.arona-theme-switching::view-transition-new(root) {
      /* 这里不能用 var(--arona-ease-inout)：::view-transition-* 是挂在
         文档根下的过渡伪元素，不是 #theme-arona 的后代，继承不到那边的
         自定义属性，var() 会失效、曲线退回 ease。所以曲线要写死。
         （--arona-reveal-x/y/r 能用，是因为 ThemeToggle 直接写在 <html> 上。） */
      animation: arona-theme-reveal 0.6s cubic-bezier(0.4, 0, 0.2, 1) forwards;
    }
    @keyframes arona-theme-reveal {
      from {
        clip-path: circle(0px at var(--arona-reveal-x, 50%) var(--arona-reveal-y, 50%));
      }
      to {
        clip-path: circle(
          var(--arona-reveal-r, 150vmax) at var(--arona-reveal-x, 50%) var(--arona-reveal-y, 50%)
        );
      }
    }
    /* 揭幕进行中：页面自身的过渡只剩重绘成本，还会把快照拍成中间态 */
    html.arona-theme-switching #theme-arona {
      transition: none;
    }
    html.arona-theme-switching .arona-header .theme-toggle svg {
      transition: none;
    }

    /* 下拉菜单的定位上下文其实在 .nav-actions（见 313 行注释），
       nav 本身不需要 relative。这里原来写的 position:relative 是旧规则，
       排在 283 行之后、把 nav 的 sticky 覆盖掉了 —— 线上实测 computed
       position 就是 relative，滚动 72px 顶栏即离开视口。
       恢复 sticky 后，顶栏在首屏横幅（75vh）区间内常驻，「随滚动收起」
       才有可见的作用区间；越过横幅后仍随 header 滚走，不会全站固定
       遮挡长文内容。宽度/居中完全沿用原盒模型，不改成 fixed。 */
    .arona-header nav {
      position: sticky;
      /* 上滑收起卡顿修复①：常驻合成层提示。nav 频繁做 transform/opacity
         动画，浏览器每次动画前临时分配 GPU 层会造成首帧"顿一下"；will-change
         让它常驻合成层，动画纯 GPU 合成、不触发布局与重绘。 */
      will-change: transform, opacity;
      /* 卡顿修复②：transform 与 opacity 此前时长不一致（260ms / 160ms），
         opacity 先结束 → 视觉上"先变透明、再上移"的分段顿挫。统一到同一
         时长 + 同一缓动，淡出与上移同步进行，动画一气呵成。 */
      transition:
        transform var(--arona-dur-base) var(--arona-ease-out),
        opacity var(--arona-dur-base) var(--arona-ease-out);
    }
    /* 06 向下滚收起。★ 抽屉/下拉打开时不再强制摘掉这个类（用户要求）：
       展开菜单后页面照常滚动，向下滚 nav 正常收起、汉堡随之上移。
       transform 会让 nav 成为 fixed 后代（菜单/遮罩）的包含块，三者同步
       位移，不会出现「导航藏了、菜单留在原地」的错位。 */
    .arona-header nav.nav-auto-hidden {
      transform: translateY(-100%);
      opacity: 0;
      pointer-events: none;
    }
    /* 卡顿修复③（关键）：收起动画期间停掉两层 backdrop-filter 重采样。
       nav::before(blur) 与 .menu(blur20) 在 nav 逐帧上移时，每帧都要按新位置
       重新采样背景做高斯模糊——这是掉帧的主因。收起时整棵子树 opacity→0、
       即将移出视口，玻璃质感已看不见，此刻关掉滤镜零视觉损失，却能让动画
       变成纯 transform+opacity 合成、丝滑不掉帧。展开恢复时滤镜随 class 移除
       立即回来。注意用 backdrop-filter 属性覆盖（非 display），过渡首尾一致。 */
    .arona-header nav.nav-auto-hidden::before,
    .arona-header nav.nav-auto-hidden .menu {
      -webkit-backdrop-filter: none;
      backdrop-filter: none;
    }
    /* nav 收起（含 transform 上移 / sticky 滚出视口）时，整棵子树 opacity:0
       视觉消失，但菜单/遮罩自身显式设了 pointer-events:auto，会残留成
       「看不见却拦截点击」的幽灵层。这里随 nav 一起禁用，上滚恢复 nav 后
       自动解禁，菜单仍可点。 */
    .arona-header nav.nav-auto-hidden .menu,
    .arona-header nav.nav-auto-hidden .menu-backdrop {
      pointer-events: none;
    }
    .arona-dropdown {
      position: absolute;
      z-index: 50;
      top: 100%;
      right: 0;
      display: flex;
      justify-content: center;
      align-items: center;
      transition:
        opacity var(--arona-dur-fast) var(--arona-ease-inout),
        transform var(--arona-dur-base) var(--arona-ease-out);
    }
    .arona-dropdown .menu-content {
      position: relative;
      background-color: var(--foreground-color);
      border-radius: 32px;
      padding: max(1.2vw, 2vh);
      gap: max(0.8vw, 1vh);
      display: flex;
      flex-direction: column;
      align-items: center;
      box-shadow: 0 0 8px rgba(var(--blue-shadow-color), 0.8);
      min-width: 200px;
    }
    .arona-dropdown[data-show='false'] {
      opacity: 0;
      transform: translateY(2px);
      pointer-events: none;
    }
    .arona-dropdown[data-show='true'] {
      opacity: 1;
      transform: translateY(15px);
    }
    .arona-dropdown .toggle-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 8px 12px;
      background: rgba(var(--blue-shadow-color), 0.05);
      border-radius: 12px;
      width: 100%;
      box-sizing: border-box;
      gap: 16px;
    }
    .arona-dropdown .toggle-row .label { font-size: 15px; color: var(--font-color-grey); font-weight: bold; white-space: nowrap; }
    .arona-dropdown .toggle-row a.arona-tool { color: var(--font-color-grey); font-size: 16px; display: inline-flex; }

    /* 首行（搜索）：虚线分隔，与 ThemeToggle/CursorToggle/SpineToggle 区分开 */
    .arona-dropdown .first-row {
      display: flex;
      gap: 0.4vw;
      padding: 8px 12px;
      padding-bottom: 1vh;
      width: 100%;
      box-sizing: border-box;
      justify-content: space-between;
      align-items: center;
      border-bottom: 1px dashed var(--font-color-grey);
    }
    .arona-dropdown .first-row .label { font-size: 15px; color: var(--font-color-grey); font-weight: bold; }
    .arona-dropdown .first-row a.arona-tool {
      color: var(--font-color-grey);
      /* 原始 less 为 max(2vw, 4vh)，在高分辨率/高窗口下会过大，这里加个上限 */
      font-size: min(max(2vw, 4vh), 44px);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      transition: transform var(--arona-dur-base) var(--arona-ease-out);
    }
    .arona-dropdown .first-row a.arona-tool:hover { transform: translateY(-3px); }

    /* 开关 */
    .arona-switch { position: relative; display: inline-block; width: 44px; height: 24px; flex-shrink: 0; }
    .arona-switch input { opacity: 0; width: 0; height: 0; }
    .arona-switch .slider {
      position: absolute; cursor: pointer; inset: 0;
      background-color: rgba(var(--blue-shadow-color), 0.15);
      transition: background-color var(--arona-dur-base) var(--arona-ease-inout); border-radius: 24px;
    }
    .arona-switch .slider:before {
      position: absolute; content: ''; height: 18px; width: 18px; left: 3px; bottom: 3px;
      /* 滑块用主题色高光而非纯白，融入液态玻璃卡片 */
      background-color: rgba(var(--blue-shadow-color), 0.15);
      box-shadow: 0 1px 3px rgba(0,0,0,0.3);
      /* 滑块用 spring，按下去有点「咬合感」；原来是简写 transition: 0.3s，
         等于 all 0.3s，连 box-shadow 也在逐帧插值 */
      transition: transform var(--arona-dur-base) var(--arona-ease-spring);
      border-radius: 50%;
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.2);
    }
    .arona-switch input:checked + .slider {
      background-color: rgba(var(--blue-shadow-color), 0.85);
      box-shadow: 0 0 12px rgba(var(--blue-shadow-color), 0.4);
    }
    .arona-header .menu li.drawer-spine-row {
      border-radius: 12px;
      background: rgba(var(--blue-shadow-color), 0.08);
      margin-top: 8px;
    }
    .arona-header .menu li.drawer-spine-row .label {
      letter-spacing: 0.02em;
    }
    .arona-switch input:checked + .slider:before {
      transform: translateX(20px);
      background-color: #fff;
    }

    /* 抽屉里的看板娘开关行：桌面端不显示（桌面用下拉面板里的开关），
       移动端在抽屉 .menu ul 末尾显示，与导航项同款分隔线。 */
    .arona-header .menu li.drawer-spine-row {
      display: none;
      align-items: center;
      justify-content: space-between;
      padding: 13px 12px;
    }
    .arona-header .menu li.drawer-spine-row .label {
      font-size: 15px;
      font-weight: bold;
      color: var(--font-color-grey);
    }

    /* 桌面端遮罩兜底：抽屉是移动端专属交互，桌面端不该有遮罩。
       JSX 里遮罩是 {drawerOpen && ...} 条件渲染，正常不会在桌面端出现；
       但视口跨断点（比如移动端展开抽屉后转屏/拉宽）存在 state 残留的
       可能 —— 那个窗口里遮罩会 fixed 铺满，把整页挡住且点不到菜单。
       这里显式 display:none 兜底，不依赖 state 一定被清干净。 */
    .arona-header .menu-backdrop { display: none; }

    /* ==================================================================
       移动端主菜单抽屉（≤768px）
       ------------------------------------------------------------------
       为什么不用「横向滑动」：移动端菜单有 6 个顶项（首页/友链/Github/
       作品集/往期整理+3子项/关于），实测 360px 下 ul 的 scrollWidth=418
       而 clientWidth=228 —— 「往期整理」和「关于」永远在屏外，用户必须
       横向滑动才能发现它们，且没有任何提示。更糟的是早先为了不被裁而做的
       「子菜单常驻缩进」会把 nav 从 64px 撑到 222px，导航栏吃掉小屏 28%
       的高度，首屏内容与 Banner 都被挤没。

       所以移动端改为常规做法：菜单折进汉堡按钮，点击后竖向抽屉展开。
         · nav 高度固定 64px，不再被子菜单撑开
         · 抽屉 fixed 覆盖，不参与 nav 布局
         · 父项点击展开子项（accordion），全部竖排、超高可滚动
         · 遮罩点击关闭
       ================================================================== */
    @media (max-width: 768px) {
      .arona-header nav { height: 64px; }
      .arona-header .hamburger { width: 44px; }

      /* 桌面端的 display:none 兜底在移动端要放开 */
      .arona-header .menu-backdrop { display: block; }

      /* 导航栏毛玻璃已移到 ::before 伪元素（见全局定义），nav 本体不再
         创建 backdrop root，因此不再需要「展开时解除 nav 模糊 + 换背景」——
         那套切换正是用户反复反馈「展开汉堡导航栏突然改变」的根因。现在
         展开前后导航栏完全一致；菜单因为脱离了 backdrop root，20px 弱
         毛玻璃即可把 banner 大字糊成柔色块，底色保持 0.47 极透。

         菜单跟随：抽屉 fixed 钉在视口（见 .menu 规则），层级在 nav 之下。
         ★ 展开后不锁背景滚动：向下滚时 nav 收起、汉堡上移（用户要求）。
         nav 的 transform 使其成为 fixed 后代（菜单/遮罩）的包含块，
         菜单与遮罩会跟随 nav 一起上移，同步收起，不留错位。 */

      /* 遮罩：fixed 铺满、盖住页面内容但压在抽屉之下。
         z-index 98 < 抽屉 99，且都在 nav（z-index 100）内。

         高度不能用 inset 推导 —— nav 上有 backdrop-filter（毛玻璃），
         而 backdrop-filter 会让该元素成为 position:fixed 的**包含块**。
         于是 bottom:0 是相对 nav（高 64px）解析的，top:64px 又正好是
         nav 的底边，高度算成 0，遮罩完全不生效、点遮罩关不掉抽屉
         （线上实测 h=0）。改成显式的视口高度，与 nav 尺寸解耦。

         宽度继续用 left/right:0 —— 相对 nav（含 backdrop-filter 的
         包含块）解析正好等于内容容器宽度，比 100vw 更贴合版心，
         也不会溢出屏幕。 */
      .arona-header .menu-backdrop {
        position: fixed;
        top: 64px;
        left: 0;
        right: 0;
        /* 两条高度做渐进增强：vh 老浏览器必支持，dvh 在移动端地址栏
           收起时更准。 */
        height: calc(100vh - 64px);
        height: calc(100dvh - 64px);
        z-index: 98;
        /* 这层只做「点空白关闭抽屉」的点击捕获，不再画黑色蒙版。
           原先 rgba(0,0,0,.55)+blur(2px) 会让整页突然发暗，
           和悬浮玻璃卡片的轻盈感冲突；抽屉本身已有不透明底和投影，
           不需要靠压暗背景来分层。 */
        background: transparent;
        -webkit-backdrop-filter: none;
        backdrop-filter: none;
        /* 与抽屉同步淡入淡出：遮罩始终在 DOM，靠 .is-open 切换。
           原先是条件渲染 + fade-in 动画，关闭时瞬间移除、抽屉还在滑动，
           背景「跳一下」显得卡顿。visibility 带过渡保证淡出可见。 */
        visibility: hidden;
        opacity: 0;
        pointer-events: none;
        transition:
          opacity 160ms var(--arona-ease-inout),
          visibility 160ms;
      }
      .arona-header .menu-backdrop.is-open {
        visibility: visible;
        opacity: 1;
        pointer-events: auto;
      }

      /* 抽屉本体。收起态用 visibility + opacity + pointer-events，
         不用 display:none（那样做不了过渡，且 pointer-events 已足够
         阻止收起态的误点）。
         left/right:0 相对 nav（含 backdrop-filter 的包含块）解析，
         正好等于版心宽度；max-height 已是显式视口单位，不受该包含块影响。 */
      .arona-header .menu {
        position: fixed;
        /* 悬浮液态玻璃卡片：四周留白，背后能看到模糊的 banner 边缘。
           改为真玻璃——半透明 tint + 全局 34px blur 把 banner 大字虚化成
           柔色块而非可读文字，菜单文字压在其上仍清晰（上线实测确认）。 */
        top: 70px;
        left: 10px;
        right: 10px;
        z-index: 99;
        max-height: calc(100vh - 82px);
        max-height: calc(100dvh - 82px);
        overflow-y: auto;
        -webkit-overflow-scrolling: touch;
        margin: 0;
        padding: 12px clamp(12px, 4vw, 18px) 16px;
        /* 纯玻璃材质：不要三角形纹路 / 虹彩 / 径向渐变等图案，只留玻璃本体——
           半透明 tint + 抽屉专用弱毛玻璃 blur20/saturate1.4（nav 的毛玻璃在
           ::before 伪元素上、nav 本体无 backdrop root，模糊能直接作用于 banner）
           + 棱镜折射边 + 顶部高光。通透感由 backdrop-filter 透出背后虚化色块
           表达，大字被糊成柔色，菜单文字压在其上仍清晰。 */
        background-color: var(--glass-drawer-bg);
        -webkit-backdrop-filter: blur(var(--glass-drawer-blur)) saturate(var(--glass-drawer-saturate));
        backdrop-filter: blur(var(--glass-drawer-blur)) saturate(var(--glass-drawer-saturate));
        border: 1px solid var(--glass-border);
        /* 准则法则3「连续圆角」：面板圆角走 token，成套 22px */
        border-radius: var(--glass-panel-radius);
        box-shadow:
          var(--glass-prism),
          0 20px 50px rgba(0,0,0,0.5),
          inset 0 1px 0 var(--glass-highlight),
          /* 底缘玻璃厚度：与导航同款双高光，材质语言一致 */
          inset 0 -2px 5px -3px var(--glass-sheen);
        visibility: hidden;
        opacity: 0;
        /* 从上方 16px + 轻微缩小处滑入，指数缓动保留「浮起」质感。
           展开提速：transform 420ms→200ms、opacity/visibility 260ms→160ms。 */
        transform: translateY(-16px) scale(0.98);
        transform-origin: top center;
        transition:
          opacity 160ms var(--arona-ease-out),
          transform 200ms cubic-bezier(0.16, 1, 0.3, 1),
          visibility 160ms;
        pointer-events: none;
      }
      .arona-header.menu-drawer-open .menu {
        visibility: visible;
        opacity: 1;
        transform: translateY(0) scale(1);
        pointer-events: auto;
      }
      /* 抽屉展开时淡出首页欢迎框，避免「记录折腾与分享」大字穿透玻璃面板
         压在菜单项上（实测命中测试：欢迎框大字绘制层级高于半透明面板，
         提高 tint/blur 也盖不住，只能让欢迎框让位）。用 :has 从根选择器
         反向选中——欢迎框(.arona-welcome-container)与 header 是不同组件，
         .menu-drawer-open 类只挂在 header 上、按常规后代选择器选不到它。
         只改容器的 opacity/visibility，不碰 .arona-welcome-box 的飞入动画，
         收起抽屉后自动恢复（实测 opacity 0→1、visibility hidden→visible）。 */
      html:has(.arona-header.menu-drawer-open) .arona-welcome-container {
        opacity: 0;
        visibility: hidden;
        pointer-events: none;
        transition: opacity 180ms var(--arona-ease-inout), visibility 180ms;
      }
      /* 菜单项错峰入场：从左侧 14px 淡入，间隔 20ms 像水波依次展开。
         提速项时长 460ms→260ms、间隔 50ms→20ms，整组收尾约 380ms。 */
      .arona-header.menu-drawer-open .menu > ul > li {
        animation: arona-nav-in 260ms cubic-bezier(0.16, 1, 0.3, 1) both;
      }
      .arona-header.menu-drawer-open .menu > ul > li:nth-child(1) { animation-delay: 20ms; }
      .arona-header.menu-drawer-open .menu > ul > li:nth-child(2) { animation-delay: 40ms; }
      .arona-header.menu-drawer-open .menu > ul > li:nth-child(3) { animation-delay: 60ms; }
      .arona-header.menu-drawer-open .menu > ul > li:nth-child(4) { animation-delay: 80ms; }
      .arona-header.menu-drawer-open .menu > ul > li:nth-child(5) { animation-delay: 100ms; }
      .arona-header.menu-drawer-open .menu > ul > li:nth-child(6) { animation-delay: 120ms; }
      @keyframes arona-nav-in {
        from { opacity: 0; transform: translateX(-14px); }
        to { opacity: 1; transform: translateX(0); }
      }
      /* 竖排：不再横向滑动 */
      .arona-header .menu ul,
      .arona-header .menu ul.menu-scroll {
        display: flex;
        flex-direction: column;
        align-items: stretch;
        gap: 2px;
        width: 100%;
        overflow: visible;
      }
      .arona-header .menu li {
        width: 100%;
        /* 准则法则5「信息靠对比分层」：分隔线主题化，替换原中性灰硬编码 */
        border-bottom: 1px solid var(--glass-divider);
      }
      .arona-header .menu li:last-child { border-bottom: none; }
      /* 抽屉末尾的看板娘开关：仅移动端显示 */
      .arona-header .menu li.drawer-spine-row {
        display: flex;
        margin-top: 6px;
      }
      .arona-header .menu > ul > li > a {
        border-radius: 12px;
        /* 按压即时反馈：轻微缩小 + 主题色底，80ms 内感知为瞬间 */
        transition: background 180ms ease-out, transform 180ms cubic-bezier(0.16, 1, 0.3, 1);
      }
      .arona-header .menu > ul > li > a:active {
        transform: scale(0.97);
        background: rgba(var(--blue-shadow-color), 0.22);
      }
      /* 统一图标：准则组件规范①「squircle 图标」——裸 FontAwesome 升级为
         玻璃底座：渐变底 + 内高光 + 底暗角 + 细描边 + 悬浮阴影，
         对应 iOS 图标的连续圆角质感。宽高固定保证文字对齐不塌行。 */
      .arona-header .menu li a .nav-item-icon {
        width: 30px;
        height: 30px;
        min-width: 30px;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        text-align: center;
        font-size: 14px;
        opacity: 1;
        color: var(--glass-icon-color);
        border-radius: var(--glass-icon-radius);
        background: var(--glass-icon-bg);
        border: 1px solid var(--glass-icon-border);
        box-shadow:
          inset 0 1px 0 var(--glass-icon-highlight),
          inset 0 -4px 8px -4px var(--glass-icon-shadow),
          0 2px 6px -2px var(--glass-icon-shadow);
      }
      /* 当前项：图标底座点亮，强化「所在位置」反馈 */
      .arona-header .menu li a.active .nav-item-icon {
        border-color: var(--glass-highlight);
        box-shadow:
          inset 0 1px 0 var(--glass-icon-highlight),
          inset 0 -4px 8px -4px var(--glass-icon-shadow),
          0 0 10px -2px var(--glass-icon-shadow);
      }
      /* 二级子菜单图标：比父级稍小、稍淡，建立层级 */
      .arona-header .menu li.has-sub > .sub-menu li a .sub-icon {
        width: 18px;
        min-width: 18px;
        text-align: center;
        font-size: 13px;
        opacity: 0.7;
      }
      .arona-header .menu li a {
        display: flex;
        align-items: center;
        gap: 8px;
        width: 100%;
        padding: 13px 12px;
        font-size: 15px;
        border-radius: 10px;
      }
      /* 父项右侧留出一个 44px 的命中区给展开按钮，
         文字仍整行可点、点了就跳转。按钮用绝对定位贴右，
         不参与 a 的 flex 流，桌面端子菜单布局完全不受影响。 */
      .arona-header .menu li.has-sub { position: relative; }
      .arona-header .menu li.has-sub > a { padding-right: 52px; box-sizing: border-box; }
      .arona-header .menu li.has-sub > .sub-toggle {
        display: flex;
        position: absolute;
        right: 6px;
        top: 0;
        width: 44px;
        height: 46px;
        align-items: center;
        justify-content: center;
        padding: 0;
        border: 0;
        background: transparent;
        color: inherit;
        cursor: pointer;
        z-index: 2;
      }
      .arona-header .menu li.has-sub > .sub-toggle i {
        transition: transform var(--arona-dur-base) var(--arona-ease-inout);
      }
      .arona-header .menu li.sub-expanded > .sub-toggle i { transform: rotate(180deg); }
      /* 子菜单默认收起，点父项才展开（accordion）。
         这里必须把桌面端那套绝对定位**全部重置**，漏一项就会整体偏移：
           · position → static（脱离 hover 时居中的绝对定位）
           · left → auto（桌面端是 left:50% + translateX(-50%) 居中；
               即使 position 变 static，某些浏览器/层叠上下文下
               left 仍会参与布局 —— 实测线上子菜单 x=-144、
               父项 x=26，横向平移了 170px，三个子项文字全跑到屏外）
           · transform → none（同一原因，且桌面端 hover/focus-within
               那条 translateX(-50%) translateY(0) 也会参与）
           · z-index → auto（桌面端 130 在抽屉里没必要，
               抽屉本体已 z-index 99 把整组抬到遮罩之上）
         选择器前缀多一层 .menu-drawer-open 是为了压过桌面端规则 ——
         同特异性的情况下靠「后写」生效，而桌面端 hover 那条在文件更早处，
         但 :hover 是动态的、随时可能重新匹配，不能只靠顺序赌。 */
      .arona-header.menu-drawer-open .menu li.has-sub > .sub-menu {
        position: static;
        left: auto;
        right: auto;
        top: auto;
        transform: none;
        z-index: auto;
        opacity: 1;
        visibility: visible;
        pointer-events: auto;
        box-shadow: none;
        display: none;
        min-width: 0;
        margin: 0;
        padding: 0 0 6px 0;
        border-width: 0;
        background: transparent;
      }
      .arona-header.menu-drawer-open .menu li.sub-expanded > .sub-menu {
        display: block;
        animation: arona-sub-in 260ms cubic-bezier(0.16, 1, 0.3, 1) both;
      }
      @keyframes arona-sub-in {
        from { opacity: 0; transform: translateY(-6px); }
        to { opacity: 1; transform: translateY(0); }
      }
      /* 桌面端 :hover / :focus-within 那条会给子菜单 translateX(-50%) translateY(0)。
         移动端抽屉里父项是被「点」展开的，鼠标不一定在它身上；
         但触屏/鼠标操作随时可能触发 :hover，把已展开的子菜单横向甩出去。
         所以这里对 hover/focus 状态也显式清掉位移。 */
      .arona-header.menu-drawer-open .menu li.has-sub:hover > .sub-menu,
      .arona-header.menu-drawer-open .menu li.has-sub:focus-within > .sub-menu {
        transform: none;
      }
      /* 父项（往期整理）：箭头在标题**左侧**，间距由父级 flex 的 gap 提供。
         这里不加 margin-left:auto —— 图标字体加载失败时箭头宽度为 0，
         auto 仍会把它甩到行尾、把标题挤到最左边（夹具实测复现过）。
         min-width 保证图标缺失时间距不塌成 0，text-align 让旋转后的
         图标仍以自身为中心，标题完全不受影响。 */
      .arona-header .menu li.has-sub > a .sub-arrow {
        min-width: 12px;
        text-align: center;
        transition: transform var(--arona-dur-base) var(--arona-ease-inout);
      }
      .arona-header .menu li.sub-expanded > a .sub-arrow { transform: rotate(90deg); }
      .arona-header .menu li.has-sub > .sub-menu li a {
        padding: 10px 12px 10px 34px;
        font-size: 14px;
      }
      /* 抽屉已把菜单全竖排展示，横向溢出提示不再有意义。
         Header.js 在移动端也会摘掉 menu-scroll-hint，这里双保险。 */
      .arona-header .menu.menu-scroll-hint::after { display: none; }
    }

    @keyframes arona-fade-in {
      from { opacity: 0; }
      to { opacity: 1; }
    }

    /* ==================================================================
       滚动进场 + 卡片鼠标高光（ScrollReveal.js）
       ------------------------------------------------------------------
       初始隐藏态挂在 html.arona-reveal-on 下，而那个类是由 JS 加上的。
       这样 JS 一旦没跑（禁用脚本/报错），内容就是正常可见的 ——
       不会把整站变成空白页。这是所有「进场动画」都必须守住的底线。

       为什么用 animation 而不是 transition：
       进场播完后，transition 的 delay（--arona-reveal-delay）会一直留在
       元素上，之后每一次 hover 位移都要先等那几百毫秒延迟，卡片会「发木」。
       改用 animation + fill-mode: backwards 就没这个问题 ——
       动画播完即失效，hover 过渡回到 .arona-post-card 自己那条，
       延迟变量留在那儿也无害。
       ================================================================== */
    .arona-reveal-on .arona-post-card,
    .arona-reveal-on .arona-sidebar .arona-side-card,
    .arona-reveal-on .arona-tag-cloud .arona-cloud-item,
    .arona-reveal-on .arona-list-heading,
    .arona-reveal-on .arona-view-box {
      opacity: 0;
    }
    .arona-reveal-on .arona-sidebar .arona-side-card.arona-revealed,
    .arona-reveal-on .arona-tag-cloud .arona-cloud-item.arona-revealed,
    .arona-reveal-on .arona-list-heading.arona-revealed,
    .arona-reveal-on .arona-view-box.arona-revealed {
      opacity: 1;
      /* 位移刻意小（16px）：幅度大了在长列表里会显得元素在「跳」。
         时长从 0.7s 收到 slow 档：0.7s 在「首屏 8 张卡片依次进场」时
         最后一张要等 1 秒多才落定，读者会以为页面还在加载。 */
      animation: arona-reveal-up var(--arona-dur-slow) var(--arona-ease-out) var(--arona-reveal-delay, 0ms) backwards;
    }
    @keyframes arona-reveal-up {
      from { opacity: 0; transform: translateY(16px); }
      to { opacity: 1; transform: translateY(0); }
    }

    /* 文章卡片单独一套：淡入先完成、位移与收拢继续走完，
       比「一条直线同步走完」更有落定感。scale 只到 .985，
       肉眼看不出形变，但边缘会有「贴上去」的实感。
       三段全程只用 transform / opacity，走合成层，不触发重排重绘；
       播完 animation 即失效（backwards 不保留终态），
       hover 的 transform 过渡照常接管，不会像 transition 那样残留延迟。 */
    .arona-reveal-on .arona-post-card.arona-revealed {
      opacity: 1;
      animation: arona-card-enter var(--arona-dur-slow) var(--arona-ease-out) var(--arona-reveal-delay, 0ms) backwards;
    }
    @keyframes arona-card-enter {
      0%   { opacity: 0; transform: translate3d(0, 22px, 0) scale(0.985); }
      55%  { opacity: 1; }
      100% { opacity: 1; transform: translate3d(0, 0, 0) scale(1); }
    }

    /* 鼠标跟随高光：指针坐标由 JS 写进 --mx / --my（百分比）。
       默认 50% 50% + opacity 0，所以没鼠标的设备上什么都不显示。 */
    .arona-post-card::after,
    .arona-sidebar .arona-side-card::after {
      content: '';
      position: absolute;
      inset: 0;
      border-radius: inherit;
      pointer-events: none;
      /* 半径 260px 约等于一张卡片的三分之一宽，跟着指针走时
         边缘刚好淡出，不会在卡片中央留下一个硬邦邦的圆。 */
      background: radial-gradient(
        260px circle at var(--mx, 50%) var(--my, 50%),
        rgba(255, 255, 255, 0.16),
        transparent 70%
      );
      opacity: 0;
      transition: opacity var(--arona-dur-base) var(--arona-ease-out);
      z-index: 1;
    }
    .arona-post-card:hover::after,
    .arona-sidebar .arona-side-card:hover::after { opacity: 1; }
    /* 深色模式下白光糊脸，换成冷蓝高光，和整体色板一致 */
    html.dark .arona-post-card::after,
    html.dark .arona-sidebar .arona-side-card::after {
      background: radial-gradient(
        260px circle at var(--mx, 50%) var(--my, 50%),
        rgba(147, 197, 253, 0.14),
        transparent 70%
      );
    }
    /* 卡片内容要压在高光之上，否则文字会被一层白纱盖住 */
    .arona-post-card > *,
    .arona-sidebar .arona-side-card > * { position: relative; z-index: 2; }

    /* 文章卡片的 hover 过渡统一写在下方 .arona-post-card 的定义处。
       这里原来还有一份 transition: transform/box-shadow/border-color，
       但注释里写的「要写在 transition: all 0.5s 之后才能覆盖」并不成立 ——
       那份 all 0.5s 在文件更后面，同权重下后写的赢，所以这一段一直是死代码，
       hover 实际走的是 all 0.5s（连 background-image 都在逐帧比对）。
       已合并到唯一一处，避免两套规则互相打架。 */

    /* 标签云：hover 抬升 + 轻微放大。原来只有背景色变化，反馈太弱 */
    .arona-tag-cloud .arona-cloud-item {
      transition:
        transform 0.35s cubic-bezier(0.22, 0.68, 0, 1),
        box-shadow 0.35s ease,
        background-color 0.3s ease;
    }
    .arona-tag-cloud .arona-cloud-item:hover {
      transform: translateY(-3px) scale(1.04);
      box-shadow: 0 4px 14px rgba(var(--blue-shadow-color), 0.35);
    }

    /* 尊重系统「减少动画」设置：位移和高光都撤掉，只留淡入。 */
    @media (prefers-reduced-motion: reduce) {
      .arona-reveal-on .arona-post-card,
      .arona-reveal-on .arona-sidebar .arona-side-card,
      .arona-reveal-on .arona-tag-cloud .arona-cloud-item,
      .arona-reveal-on .arona-list-heading,
      .arona-reveal-on .arona-view-box {
        opacity: 1;
        animation: none;
      }
      .arona-post-card::after,
      .arona-sidebar .arona-side-card::after { display: none; }
      .arona-post-card:hover,
      .arona-tag-cloud .arona-cloud-item:hover { transform: none; }
      /* 玻璃材质保留，但撤掉所有扫光与位移反馈 */
      .arona-search-dialog .dialog-content::before,
      .arona-search-dialog .dialog-cover,
      .arona-totop-ring::after { animation: none; }
      .arona-post-card .tags li a:hover,
      .arona-search-dialog .search-item:hover,
      .arona-pagination .page-number:hover,
      .arona-totop:hover .arona-totop-ring { transform: none; }
    }

    /* ==================================================================
       Banner 横幅 (Banner.astro)
       ================================================================== */
    .arona-banner {
      transform: translateZ(0);
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 75vh;
      z-index: 1;
      mask: linear-gradient(to top, transparent, var(--general-background-color) 5%);
      -webkit-mask: linear-gradient(to top, transparent, var(--general-background-color) 5%);
      perspective: 1000px;
      overflow: hidden;
      -webkit-user-drag: none;
      /* 原来这里有一条 transition: height 0.3s。
         height 是布局属性，而 banner 高 75vh —— 文章页切到 .postViewer
         (50vh) 时会让整页重排 300ms，正好撞上首屏渲染，白白多掉几帧。
         这个类在挂载时一次性加上的，本来也看不到过渡，直接去掉。 */
    }
    .arona-banner.postViewer { height: 50vh; }
    .arona-banner.loadingComplete {
      animation: arona-fade-blur-in var(--arona-dur-slow) var(--arona-ease-out) forwards;
    }
    /* 进场：原来是 filter: blur(≈10px) + scale(1.5) → 清晰 + scale(1)。
       问题在于它作用的是一块 75vh 的全屏 banner，而且正好在首屏渲染那一刻跑：
       blur 无法合成，每一帧都要对整块区域做一次高斯模糊，实测是本站
       最贵的一段动画（同一帧里还要画 banner 背景图、波浪 SVG、欢迎框）。
       现在只保留 scale 的「落定」感：位移全部走 transform，纯合成层，
       不产生任何重绘。视觉上少了「从雾里显影」，但首屏稳得多。 */
    @keyframes arona-fade-blur-in {
      from { transform: scale(1.06); }
      to { transform: scale(1); }
    }
    .arona-banner .banner-content {
      position: relative;
      z-index: 80;
      display: flex;
      align-items: center;
      justify-content: center;
      width: 100%;
      height: 100%;
    }
    .arona-banner .bg-layer {
      position: absolute;
      top: 0; left: 0;
      width: 100%; height: 100%;
      background-size: cover;
      background-position: center center;
      background-repeat: no-repeat;
      filter: var(--img-brightness);
      /* 只过渡 opacity。原来还带 filter 0.5s —— --img-brightness 会随
         深浅色切换变化，而 filter 过渡意味着整张全屏背景图每帧重新做一次
         亮度合成，正好和主题揭幕动画抢同一段时间。改为瞬时生效：
         换肤时它本来就藏在揭幕的圆形裁剪里，看不出来。 */
      transition: opacity var(--arona-dur-slow) var(--arona-ease-inout);
      z-index: -1;
    }
    .arona-banner #arona-bg-current { opacity: 1; }
    .arona-banner #arona-bg-next { opacity: 0; }
    .arona-banner .transitioning-in { opacity: 1 !important; }
    .arona-banner #arona-wave {
      position: absolute;
      bottom: 0; left: 0;
      z-index: 50;
    }

    /* ==================================================================
       WelcomeBox 欢迎框 (WelcomeBox.astro)
       ================================================================== */
    .arona-welcome-container {
      display: flex;
      justify-content: center;
      align-items: center;
      width: 100%;
      height: 100%;
      position: absolute;
      top: 0; left: 0;
      z-index: 5;
      perspective: 1000px;
      /* 顶部安全区：nav 是 sticky 常驻且 z-index 100，欢迎框整块垂直居中、
         大字又靠 margin 上推，正好被导航压住（实测桌面被吃 28~144px）。
         nav 高度由 Header.js 的 ResizeObserver 写进 --arona-nav-h；
         回退值按「桌面 132 / 移动 64」分别给，保证 JS 水合前也大致对。
         box-sizing 让 padding 计入 100% 高度，内容在剩余空间里居中。 */
      box-sizing: border-box;
      padding-top: calc(var(--arona-nav-h, 132px) + 12px);
    }
    .arona-welcome-box {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      z-index: 100;
      /* text-shadow 的过渡同样是逐帧重绘（欢迎框是大字号，模糊半径大），
         换肤时颜色本来就在圆形揭幕里被盖住，没必要做过渡。
         3D 倾斜不再走 CSS transition：WelcomeBox.js 用 rAF 逐帧写 transform
         （cur 逼近 target 已自带缓动），若再叠 0.26s transition 会让倾斜
         永远慢半拍、产生果冻感，且与陀螺仪高频更新打架。只保留 color 过渡。 */
      transition: color var(--arona-dur-slow) var(--arona-ease-inout);
    }
    /* 首页加载飞入（复刻 blog 子站 Banner 的 fade-blur-in）。
       三条要求对应：① pending 初始态 SSR 首帧即隐藏，杜绝「页面好了又
       突然飞入」；② 主标题延迟到飞入完成后才淡入；③ JS 每次挂载都触发。 */
    /* 初始隐藏态：用独立 scale / filter / opacity，不与 3D transform 打架。
       6.5s CSS failsafe 兜底「JS 未执行」时也能显示（晚于 JS 的 5s safety；
       正常路径下 pending 早已移除，此动画不会生效）。 */
    .arona-welcome-box.arona-fly-pending {
      opacity: 0;
      scale: 1.5;
      filter: blur(16px);
      animation: arona-fly-failsafe 700ms ease-out 6.5s both;
    }
    @keyframes arona-fly-failsafe {
      to { opacity: 1; scale: 1; filter: blur(0); }
    }
    /* 主标题默认隐藏；飞入开始后延迟 450ms（=飞入时长）才淡入，
       确保「飞入动画播放完成后再显示主标题部件」。流畅优先：整体提速。
       pending 分支延迟 6.5s 与 failsafe 同步，供 JS 未执行的极端降级。 */
    .arona-welcome-text { opacity: 0; }
    .arona-fly-in .arona-welcome-text {
      animation: arona-title-fade 260ms ease-out 450ms both;
    }
    .arona-fly-pending .arona-welcome-text {
      animation: arona-title-fade 400ms ease-out 6.5s both;
    }
    @keyframes arona-title-fade {
      from { opacity: 0; }
      to { opacity: 1; }
    }
    /* 飞入动画：box 整体从 scale1.5 / blur16 / 透明 收敛到正常，450ms。
       both 保持首尾态，动画结束后停在正常显示。 */
    .arona-welcome-box.arona-fly-in {
      animation: arona-fly-in 450ms cubic-bezier(0.25, 0.46, 0.45, 0.94) both;
    }
    @keyframes arona-fly-in {
      from { scale: 1.5; filter: blur(16px); opacity: 0; }
      to { scale: 1; filter: blur(0); opacity: 1; }
    }
    @media (prefers-reduced-motion: reduce) {
      .arona-welcome-box.arona-fly-pending {
        opacity: 1; scale: 1; filter: none; animation: none;
      }
      .arona-welcome-box.arona-fly-in { animation: none; }
      .arona-welcome-text,
      .arona-fly-in .arona-welcome-text,
      .arona-fly-pending .arona-welcome-text { opacity: 1; animation: none; }
    }
    .arona-welcome-text {
      /* 由 span 改为 h1 后需显式清掉 h1 默认 margin-top，避免顶部多出空隙 */
      margin-top: 0;
      /* 字号与间距同时受宽度和高度约束。原来只按 vw：21:9 超宽下
         会放大到 115px、矮窗口仍硬撑 64px，再配 128px 的下边距，
         整组内容被顶出 75vh 横幅（1440x600 时大字甚至跑到视口外）。
         clamp + min(vw, vh) 让它在宽屏和矮屏都自动收紧。 */
      font-size: clamp(26px, min(4vw, 6vh), 72px);
      font-weight: bold;
      color: var(--welcome-text-color);
      text-shadow: var(--welcome-text-shadow);
      text-align: center;
      margin-bottom: clamp(12px, min(3.5vw, 4.5vh), 48px);
      user-select: none;
    }
    .arona-info-box {
      display: flex;
      flex-direction: column;
      align-items: center;
      position: relative;
      padding: 6vh 2vw 3vh;
      width: max(576px, 40vw);
      max-width: 90vw;
      box-sizing: border-box;
      border-radius: 3vw;
      /* 极致玻璃：折射强度与高光边统一走 --glass token，和导航/命令面板同一材质语言。
         原 --info-box-shadow 保留在最外层做浮起层次。 */
      box-shadow:
        var(--info-box-shadow),
        var(--glass-prism),
        inset 0 0 0 1px var(--glass-border),
        inset 0 1px 0 var(--glass-highlight);
      -webkit-backdrop-filter: blur(var(--glass-blur)) saturate(var(--glass-saturate));
      backdrop-filter: blur(var(--glass-blur)) saturate(var(--glass-saturate));
      background: var(--glass-iridescent), linear-gradient(0deg, var(--infobox-background-initial), var(--glass-tint-strong));
    }
    .arona-info-box .avatar {
      position: absolute;
      top: 0; left: 50%;
      transform: translate(-50%, -50%);
      width: max(128px, 7.5vw);
      height: max(128px, 7.5vw);
      border-radius: 50%;
      border: solid 3px var(--infobox-border-color);
      /* 只过渡 transform：整圈旋转本身已经是「够重」的反馈，
         再叠 box-shadow + filter 的逐帧插值只会拖慢它。
         filter（--img-brightness）是深浅色用的，换肤时在揭幕里，不必过渡。 */
      transition: transform var(--arona-dur-slow) var(--arona-ease-out);
      box-shadow: 0 0 2px rgba(0, 0, 0, 0.6);
      cursor: pointer;
      user-select: none;
      filter: var(--img-brightness);
    }
    .arona-info-box .avatar:hover {
      transform: translate(-50%, -50%) rotate(1turn) scale(1.1);
      box-shadow: 0 0 7px rgba(0, 0, 0, 0.6);
    }
    .arona-info-box .name { font-size: max(32px, 1.5vw); margin-top: 3vh; }
    .arona-info-box .motto {
      font-size: max(18px, 1vw);
      font-weight: bold;
      margin-top: 3vh;
      text-align: center;
      min-height: 1.6em;
    }
    .arona-info-box .motto .pointer {
      display: inline-block;
      margin: -0.5vh 0 0;
      vertical-align: middle;
      width: 2px;
      height: max(18px, 1vw);
      background-color: var(--font-color-grey);
      /* 原来在关键帧里改 background-color —— 那是一条永不停止的无限动画，
         每 0.8s 都要重绘一次。改成改 opacity：合成属性，不产生重绘。 */
      animation: arona-pointer-blink 0.8s linear infinite;
    }
    @keyframes arona-pointer-blink {
      0%, 40% { opacity: 1; }
      60%, 100% { opacity: 0; }
    }
    .arona-info-box ul {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-top: 3.5vh;
      width: 12vw;
      padding: 0;
      list-style: none;
    }
    .arona-info-box ul li { margin: 0; padding: 0; }
    .arona-info-box ul li a { display: inline-flex; }
    .arona-info-box .social {
      width: max(32px, 1.5vw);
      height: max(32px, 1.5vw);
      /* 原来是 transition: all 0.5s —— 图标上会变的只有颜色和那层辉光。
         这里的 drop-shadow 只作用在 32px 的小图标上，代价可忽略，
         所以保留原设计（辉光），只是把 all 收窄成明确的两个属性。 */
      transition:
        color var(--arona-dur-fast) var(--arona-ease-inout),
        filter var(--arona-dur-base) var(--arona-ease-out);
      color: var(--font-color-grey);
      vertical-align: middle;
    }
    .arona-info-box .social:hover { filter: drop-shadow(0 0 5px var(--font-color-grey)); }

    /* 矮窗口（如 1440x600 / 1280x720）：横幅只有 45~54vh，
       扣掉导航安全区后放不下原尺寸的玻璃卡片，收紧内边距与头像。
       限定 min-width:769px —— 移动端有自己的一套 vh 规则，
       两边不能互相覆盖。 */
    @media (max-height: 720px) and (min-width: 769px) {
      .arona-info-box { padding: 3vh 2vw 2vh; }
      .arona-info-box .avatar { width: 88px; height: 88px; }
      .arona-info-box .name { font-size: 24px; margin-top: 1.5vh; }
      .arona-info-box .motto { font-size: 14px; margin-top: 1.2vh; }
      .arona-info-box ul { margin-top: 1.5vh; }
    }

    @media (max-width: 768px) {
      .arona-welcome-container { padding-top: calc(var(--arona-nav-h, 64px) + 12px); }
      .arona-welcome-text { font-size: 5vh; margin-bottom: 10vh; }
      .arona-info-box { padding: 5vh 6vw 2vh; width: 75vw; border-radius: 4vh; }
      .arona-info-box .avatar { width: 10vh; height: 10vh; }
      .arona-info-box .name { font-size: 2.5vh; margin-top: 1.8vh; }
      .arona-info-box .motto { font-size: 1.5vh; margin-top: 1.5vh; }
      .arona-info-box ul { margin-top: 1.8vh; width: 32vw; }
      .arona-info-box .social { width: 2vh; height: 2vh; }
    }

    /* 文章页 Banner 文字 */
    .arona-post-banner {
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      color: var(--post-InnerBanner-color);
      text-shadow: 0 0 5px rgba(0, 0, 0, 0.8);
      z-index: 100;
      transition: color var(--arona-dur-slow) var(--arona-ease-inout);
      padding: 0 20px;
      text-align: center;
    }
    .arona-post-banner .title {
      font-size: max(64px, 4.5vw);
      margin: 0 0 50px;
      color: var(--post-InnerBanner-color);
      transition: color var(--arona-dur-slow) var(--arona-ease-inout);
      word-break: break-word;
      overflow-wrap: break-word;
      max-width: 100%;
    }
    .arona-post-banner .status {
      font-size: max(20px, 1vw);
      font-weight: bold;
      color: var(--post-InnerBanner-color);
      transition: color var(--arona-dur-slow) var(--arona-ease-inout);
      word-break: break-word;
      max-width: 100%;
      line-height: 1.6;
    }
    @media (max-width: 768px) {
      .arona-post-banner { padding: 0 16px; }
      .arona-post-banner .title { font-size: clamp(28px, 6vw, 5vh); margin-bottom: 24px; }
      .arona-post-banner .status { font-size: clamp(14px, 3vw, 1.5vh); }
    }

    /* ==================================================================
       主内容
       ================================================================== */
    .arona-main { flex: 1; min-height: 40vh; }

    /* 文章列表 (PostsList.astro) */
    .arona-posts-content { margin-top: 50px; }
    .arona-posts-list { position: relative; overflow-wrap: break-word; }

    .arona-post-card {
      position: relative;
      display: flex;
      flex-direction: column;
      margin: 0 0 50px 0;
      padding-bottom: 16px;
      background-color: var(--foreground-color);
      border-radius: 32px;
      border-left: solid 16px var(--pot-border-left);
      background-image: var(--deco1);
      background-size: contain;
      background-position: right;
      background-repeat: no-repeat;
      /* 表面玻璃感：常驻一条顶部内高光 + 折射描边。
         刻意保持实心底、不加 backdrop-filter —— 之前 A/B 实测整卡
         半透明会透出 banner 大字、文字读不清，所以这里只做「表面」，
         不做「体积」玻璃。 */
      box-shadow:
        inset 0 1px 0 var(--glass-highlight),
        inset 0 0 0 1px var(--glass-border),
        0 0 8px rgba(var(--blue-shadow-color), 0.8);
      /* hover 只动 transform 与 border-left-color，两者都不触发重排；
         阴影的加深交给下面 ::before 的 opacity 过渡 ——
         box-shadow 是纯绘制属性，逐帧插值会让整张卡（含背景装饰图）
         每帧重绘一次，长列表里 hover 扫过去会明显掉帧。 */
      transition:
        transform var(--arona-dur-slow) var(--arona-ease-out),
        border-left-color var(--arona-dur-slow) var(--arona-ease-inout);
    }
    /* 阴影层：一块和卡片等大的透明伪元素，常驻一层较重的阴影，
       hover 时只改它的 opacity（合成属性，零重绘）。
       left 取 -16px 是为了抵消卡片 16px 的左边框 ——
       绝对定位的参照是 padding box，不减的话阴影会整体右移 16px。 */
    .arona-post-card::before {
      content: '';
      position: absolute;
      top: 0; right: 0; bottom: 0; left: -16px;
      border-radius: inherit;
      pointer-events: none;
      /* 悬浮态叠一层玻璃折射描边，和卡片常驻内高光呼应 */
      box-shadow:
        inset 0 0 0 1px var(--glass-border),
        0 8px 26px rgba(var(--blue-shadow-color), 0.5);
      opacity: 0;
      transition: opacity var(--arona-dur-slow) var(--arona-ease-out);
      z-index: 0;
    }
    .arona-post-card:hover::before { opacity: 1; }
    .arona-post-card:hover {
      /* 浮升 4px 而不是 2px：竖条同时点亮，2px 在视觉上几乎看不出来 */
      transform: translateY(-4px);
      border-left-color: var(--color-blue);
    }
    .arona-post-card .pinned {
      position: absolute;
      width: 42px; height: 42px;
      top: -8px; right: -8px;
      border-radius: 50px;
      background: var(--icon-pinned) no-repeat;
      background-size: contain;
      box-shadow: 0 0 6px rgba(var(--blue-shadow-color), 0.65);
    }
    .arona-post-card .post-header {
      display: flex;
      gap: 24px;
      padding: 32px 40px 0;
      position: relative;
      align-items: stretch;
    }
    .arona-post-card .cover-container {
      flex: 0 0 180px;
      height: 140px;
      border-radius: 12px;
      overflow: hidden;
      position: relative;
      margin-left: -8px;
      margin-bottom: 15px;
      align-self: center;
    }
    .arona-post-card .cover-container img {
      width: 100%; height: 100%;
      object-fit: cover;
      transition: transform var(--arona-dur-base) var(--arona-ease-out);
      border-radius: 12px;
    }
    .arona-post-card .cover-container img:hover { transform: scale(1.05); }
    .arona-post-card .header-content { flex: 1; min-width: 0; display: flex; flex-direction: column; }
    .arona-post-card .title { position: relative; margin-bottom: 8px; }
    .arona-post-card .title .title-dot {
      width: 4px; height: 20px;
      position: absolute;
      left: -16px; top: 9.5px;
      background: var(--pot-border-left);
      border-radius: 2px;
      transition: background-color var(--arona-dur-slow) var(--arona-ease-inout);
    }
    .arona-post-card .title .name {
      display: flex;
      align-items: center;
      gap: 4px;
      font-size: 28px;
      margin: 0;
      line-height: 1.2;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .arona-post-card .title .name a {
      color: var(--font-color-grey);
      /* text-shadow 是绘制属性，28px 标题上做 0.5s 过渡 = 每帧重新模糊一遍
         文字轮廓。保留这个辉光效果，但把时长收到 fast 档：
         0.5s 拖得越久，重绘的帧数越多，看起来也越「黏」。 */
      transition:
        text-shadow var(--arona-dur-fast) var(--arona-ease-out),
        color var(--arona-dur-base) var(--arona-ease-inout);
      text-decoration: none;
    }
    .arona-post-card .title .name a:hover { text-shadow: 0 0 3px var(--font-color-grey); }
    .arona-post-card .meta-info-bar {
      display: flex;
      align-items: center;
      flex-wrap: wrap;
      margin-bottom: 7px;
      opacity: 0.75;
      font-size: 16px;
      color: var(--font-color-grey);
    }
    .arona-post-card .meta-info-bar .meta-icon {
      width: 16px; height: 16px;
      color: var(--font-color-grey);
      margin-right: 4px;
      vertical-align: middle;
      display: inline-flex;
    }
    .arona-post-card .meta-info-bar .meta-icon i { font-size: 14px; line-height: 1; }
    .arona-post-card .meta-info-bar .sep {
      display: inline-block;
      border-radius: 50%;
      height: 4px; width: 4px;
      background-color: var(--font-color-grey);
      margin: 0 16px;
      flex-shrink: 0;
    }
    .arona-post-card .tags {
      display: flex;
      align-items: center;
      flex-wrap: wrap;
      padding: 0;
      margin: 0 0 6px 0;
      list-style: none;
    }
    .arona-post-card .tags li { display: flex; align-items: center; padding-top: 6px; margin-right: 12px; }
    .arona-post-card .tags li a {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      padding: 3px 10px;
      color: var(--font-color-gold);
      /* 胶囊形 + 深色半透明底：金色文字在浅玻璃上会看不清，
         所以这枚玻璃用 accent（蓝/紫）染底，而不是纯白 tint。 */
      background-color: var(--glass-accent);
      border-radius: 999px;
      -webkit-backdrop-filter: blur(8px) saturate(1.4);
      backdrop-filter: blur(8px) saturate(1.4);
      box-shadow:
        inset 0 0 0 1px var(--glass-border),
        inset 0 1px 0 var(--glass-highlight);
      transition:
        background-color var(--arona-dur-fast) var(--arona-ease-inout),
        box-shadow var(--arona-dur-base) var(--arona-ease-out),
        transform var(--arona-dur-base) var(--arona-ease-out);
      text-decoration: none;
      font-size: 16px;
    }
    .arona-post-card .tags li a:hover {
      background-color: var(--glass-accent-hover);
      color: var(--font-color-gold);
      transform: translateY(-1px) scale(1.03);
      box-shadow:
        inset 0 0 0 1px var(--glass-highlight),
        inset 0 1px 0 var(--glass-highlight),
        0 4px 12px var(--glass-shadow);
    }
    .arona-post-card .excerpt { flex: 1; display: flex; align-items: flex-end; color: var(--font-color-grey); }
    .arona-post-card .excerpt p { margin: 0; }

    @media (max-width: 768px) {
      .arona-post-card { margin: 0 8px 30px 8px; background-size: cover; border-left: solid 1.5vh var(--pot-border-left); }
      .arona-post-card .pinned { display: none; }
      .arona-post-card .post-header { flex-direction: column; gap: 16px; padding: 24px 20px 0; }
      .arona-post-card .cover-container { flex: none; width: 100%; height: 240px; margin-left: 0; }
      .arona-post-card .title .name { font-size: 24px; }
      .arona-post-card .title .title-dot { height: 18px; top: 6px; }
      .arona-post-card .meta-info-bar { font-size: 12px; }
      .arona-post-card .excerpt { font-size: 12px; }
    }

    /* 分页 */
    .arona-pagination {
      display: flex; align-items: center; justify-content: space-between; margin-top: 50px;
    }
    /* 页码条等价 iOS 的 GlassEffectContainer：外层一整块玻璃把相邻按钮
       「融」成同一个材质，内层每颗页码是独立可交互的玻璃胶囊。 */
    .arona-pagination .page-numbers {
      display: flex; align-items: center; gap: 6px;
      padding: 5px;
      border-radius: 999px;
      background-color: var(--glass-tint);
      -webkit-backdrop-filter: blur(var(--glass-blur)) saturate(var(--glass-saturate));
      backdrop-filter: blur(var(--glass-blur)) saturate(var(--glass-saturate));
      box-shadow: inset 0 0 0 1px var(--glass-border), inset 0 1px 0 var(--glass-highlight);
    }
    .arona-pagination .page-number {
      display: flex; align-items: center; justify-content: center;
      width: 32px; height: 32px; font-size: 16px; border-radius: 999px;
      color: var(--icon-color); background-color: transparent;
      transition:
        background-color var(--arona-dur-fast) var(--arona-ease-inout),
        box-shadow var(--arona-dur-base) var(--arona-ease-out),
        transform var(--arona-dur-base) var(--arona-ease-out);
    }
    .arona-pagination .page-number:hover,
    .arona-pagination .page-number.active {
      background-color: var(--glass-accent);
      color: var(--font-color-gold);
      box-shadow: inset 0 1px 0 var(--glass-highlight), 0 2px 8px var(--glass-shadow);
    }
    .arona-pagination .page-number:hover { transform: translateY(-1px); }
    .arona-page-btn { padding: 8px 16px; border-radius: 8px; background: var(--btn-background); color: #fff; text-decoration: none; font-size: 14px; transition: background-color var(--arona-dur-fast) var(--arona-ease-inout), color var(--arona-dur-fast) var(--arona-ease-inout); }
    .arona-page-btn:hover { background: var(--btn-hover); color: #fff; }
    .arona-load-more { width: 100%; margin: 16px 0; padding: 16px 0; text-align: center; cursor: pointer; color: var(--font-color-grey); }
    .arona-load-more:hover { color: var(--color-blue); }

    /* 主内容 + 侧边栏（列表页布局；Endless647 首页为单列，此处仅在非全宽时启用侧栏） */
    .arona-main-flex { display: flex; gap: 24px; align-items: flex-start; }
    .arona-content-col { flex: 1; min-width: 0; }
    .arona-sidebar { width: 288px; flex-shrink: 0; }
    @media (max-width: 1024px) {
      .arona-main-flex { flex-direction: column; }
      .arona-sidebar { width: 100%; }
    }

    /* ==================================================================
       Footer 玻璃页脚 (Footer.astro)
       ================================================================== */
    .arona-footer {
      display: flex;
      align-items: center;
      justify-content: space-between;
      height: 72px;
      width: calc(100% - 48px);
      max-width: 1200px;
      margin: 50px auto 0;
      padding: 0 16px;
      box-sizing: border-box;
      border-radius: 32px 32px 0 0;
      border-top: solid 2px var(--foreground-color);
      border-left: solid 2px var(--foreground-color);
      border-right: solid 2px var(--foreground-color);
      background: linear-gradient(0.75turn, transparent, var(--foreground-color) 25%), var(--triangle-background);
      -webkit-backdrop-filter: var(--blur-val);
      backdrop-filter: var(--blur-val);
      box-shadow: 0 0 8px rgba(var(--blue-shadow-color), 0.8);
      z-index: 100;
    }
    .arona-footer .footer-info { line-height: 1.5; font-size: 14px; color: var(--font-color-grey); }
    .arona-footer .footer-line { display: flex; flex-wrap: wrap; align-items: center; gap: 0 4px; }
    .arona-footer .separator { opacity: 0.5; }
    .arona-footer .footer-info a { color: var(--color-blue); text-decoration: none; }
    .arona-footer .footer-logo { display: flex; align-items: center; height: 75%; }
    .arona-footer .footer-logo img { height: 100%; width: auto; filter: drop-shadow(0 0 8px #328cfa); }
    /* 页脚「异次元之旅」跳转徽章（官方接入：指向 travel.moe/go.html） */
    .arona-footer .arona-moe-badge {
      display: inline-flex;
      align-items: center;
      text-decoration: none;
    }
    .arona-footer .arona-moe-badge-inner {
      position: relative;
      display: inline-flex;
      align-items: center;
      gap: 4px;
      padding: 2px 8px 2px 3px;
      border-radius: 999px;
      overflow: hidden;
      background-color: rgba(var(--blue-shadow-color), 0.1);
      transition:
        background-color var(--arona-dur-base) var(--arona-ease-inout),
        transform var(--arona-dur-base) var(--arona-ease-out);
    }
    .arona-footer .arona-moe-badge-inner img {
      width: 16px;
      height: 16px;
      object-fit: contain;
      transition: transform var(--arona-dur-base) var(--arona-ease-spring);
    }
    .arona-footer .arona-moe-badge-text {
      font-size: 12px;
      line-height: 1;
      color: var(--color-blue);
      white-space: nowrap;
    }
    .arona-footer .arona-moe-badge:hover .arona-moe-badge-inner {
      background-color: rgba(var(--blue-shadow-color), 0.18);
      transform: translateY(-1px);
    }
    .arona-footer .arona-moe-badge:hover .arona-moe-badge-inner img {
      transform: scale(1.15) rotate(-10deg);
    }
    .arona-footer .arona-moe-badge-shine {
      position: absolute;
      inset: 0;
      pointer-events: none;
      /* 浅色底用淡蓝光，深色下再换回白光（见 html.dark 覆盖） */
      background: linear-gradient(
        105deg,
        transparent 30%,
        rgba(56, 168, 255, 0.32) 50%,
        transparent 70%
      );
      transform: translateX(-130%);
      opacity: 0;
    }
    html.dark .arona-footer .arona-moe-badge-shine {
      background: linear-gradient(
        105deg,
        transparent 30%,
        rgba(255, 255, 255, 0.5) 50%,
        transparent 70%
      );
    }
    .arona-footer .arona-moe-badge:hover .arona-moe-badge-shine {
      animation: arona-moe-sweep 0.75s var(--arona-ease-out);
    }
    @media (max-width: 768px) {
      .arona-footer { width: calc(100% - 24px); }
      .arona-footer .footer-info { font-size: 12px; }
      .arona-footer .footer-logo img { height: 26px; }
      .arona-footer .arona-moe-badge-inner img { width: 14px; height: 14px; }
      .arona-footer .arona-moe-badge-text { font-size: 11px; }
    }

    /* ==================================================================
       回到顶部 (BackToTop.astro)
       ================================================================== */
    .arona-totop {
      position: fixed;
      z-index: 100;
      right: 3%;
      bottom: 50px;
      filter: drop-shadow(0 0 8px #7171a9);
      /* 原来是 transition: all 0.5s，而隐藏态改的是 bottom/right ——
         fixed 元素上动 bottom/right 是布局动画，每次滚动跨过阈值都要
         重算一次定位并整层重绘。改成 transform + opacity，纯合成。 */
      transition:
        opacity var(--arona-dur-base) var(--arona-ease-inout),
        transform var(--arona-dur-base) var(--arona-ease-out);
      opacity: 1;
      transform: translate(0, 0) scale(1);
      cursor: pointer;
      border: none;
      background: transparent;
      padding: 0;
    }
    .arona-totop img { width: 85px; height: auto; pointer-events: none; display: block; }
    /* 藏到右下角视野外：位移量按视口算，任何尺寸下都能完全移出 */
    .arona-totop.hidden {
      opacity: 0;
      transform: translate(30vw, 30vh) scale(0.5);
      pointer-events: none;
    }
    @media (max-width: 768px) { .arona-totop { right: 5%; } .arona-totop img { width: 8vh; } }

    /* 进度环：套在图标外面的一圈描边圆环。
       stroke-dashoffset 由 BackToTop.js 按滚动进度改，
       这里只负责「画成什么样」。rotate(-90deg) 让进度从顶点起算，
       否则 SVG 圆是从 3 点钟方向开始的，看着像随机从侧面冒出来。 */
    .arona-totop-ring { position: relative; display: block; line-height: 0; }
    .arona-totop-ring svg {
      position: absolute;
      inset: 0;
      width: 100%; height: 100%;
      transform: rotate(-90deg);
      overflow: visible;
    }
    .arona-totop-ring circle {
      fill: none;
      stroke-linecap: round;
      /* 线宽按 viewBox 100 的比例给，图标缩放时环跟着一起缩 */
      stroke-width: 6;
    }
    .arona-totop-ring .ring-track { stroke: rgba(var(--blue-shadow-color), 0.22); }
    .arona-totop-ring .ring-bar {
      stroke: var(--color-blue);
      /* 进度环本身也要有过渡，否则快速滚动时它一格格跳。
         0.15s 已经够短，改 token 会把「跟手」变成「拖手」，保持线性短过渡。 */
      transition: stroke-dashoffset 0.15s linear;
      filter: drop-shadow(0 0 4px rgba(var(--blue-shadow-color), 0.7));
    }
    html.dark .arona-totop-ring .ring-bar { stroke: #9ec5fd; }
    /* hover 时图标轻微放大，配合 ring 一起给反馈 */
    .arona-totop:hover .arona-totop-ring { transform: scale(1.06); }
    .arona-totop-ring { transition: transform var(--arona-dur-base) var(--arona-ease-out); }

    /* Liquid Glass 底托：给悬浮按钮垫一块圆形玻璃，进度环与图标浮在其上。
       inset 9% 留出进度环的描边空间，不遮住 r=46 的环。 */
    .arona-totop-ring::before {
      content: '';
      position: absolute;
      inset: 9%;
      border-radius: 50%;
      background-color: var(--glass-tint-strong);
      -webkit-backdrop-filter: blur(12px) saturate(1.5);
      backdrop-filter: blur(12px) saturate(1.5);
      box-shadow:
        inset 0 0 0 1px var(--glass-border),
        inset 0 1px 0 var(--glass-highlight),
        0 6px 20px var(--glass-shadow);
      pointer-events: none;
      z-index: 0;
      transition: background-color var(--arona-dur-base) var(--arona-ease-inout);
    }
    /* 镜面反光扫过：只在 hover 时跑一次，对应 iOS 的 .interactive() */
    .arona-totop-ring::after {
      content: '';
      position: absolute;
      inset: 9%;
      border-radius: 50%;
      background: linear-gradient(120deg, transparent 34%, var(--glass-sheen) 50%, transparent 66%);
      opacity: 0;
      pointer-events: none;
      z-index: 0;
    }
    .arona-totop:hover .arona-totop-ring::after { animation: arona-liquid-sweep 0.8s var(--arona-ease-out); }
    .arona-totop:hover .arona-totop-ring::before { background-color: var(--glass-tint-strong); }
    .arona-totop-ring svg { z-index: 1; }
    .arona-totop-ring img { position: relative; z-index: 1; }

    /* ==================================================================
       Splash 开屏 (Splash.astro)
       ================================================================== */
    html.arona-splash-loading { overflow: hidden !important; }
    html.arona-splash-loading body { overflow: hidden !important; height: 100vh !important; }
    .arona-splash {
      position: fixed;
      top: 0; left: 0;
      width: 100vw; height: 100vh;
      /* 默认不显示：SSR 已经把真实内容画出来了，开屏若在 HTML 里就可见，
         会把内容盖到 JS 下载完为止（慢网实测 5~7 秒）。由 Splash.js 在
         「页面本来没有 SSR 内容」时再挂 .arona-splash-on 打开。 */
      display: none;
      justify-content: center;
      align-items: center;
      background: linear-gradient(#b9e6f6, #ece5f4);
      z-index: 9999;
      transition: opacity 500ms ease-in-out;
    }
    .arona-splash.arona-splash-on { display: flex; }
    .arona-splash svg { width: min(60vw, 900px); height: auto; }
    .arona-splash .triangle-group path { fill: white; fill-opacity: 0.15; }
    .arona-splash .circle-path { fill: #e0f0fa; fill-opacity: 0.9; }
    .arona-splash .led-path { fill: white; filter: url(#arona-splash-glow); }
    .arona-splash .glow-color { flood-color: white; }
    /* 呼吸：原来由 Splash.js 用 requestAnimationFrame 每帧把 <g> 的
       style.opacity 加减 0.01 来驱动 —— 等于让主线程常驻 60fps 循环，
       而这段时间恰好是首屏最忙的时候（还要解析 CSS、水合 React）。
       换成 CSS 动画后由样式/合成线程接管，主线程彻底空出来。
       用 alternate 而不是手写方向判断，也省掉了 JS 里的边界回弹逻辑。 */
    .arona-splash .breath-group {
      animation: arona-splash-breathe 1.6s var(--arona-ease-inout) infinite alternate;
    }
    @keyframes arona-splash-breathe {
      from { opacity: 0.3; }
      to { opacity: 1; }
    }
    html.dark .arona-splash, html[theme='dark'] .arona-splash { background: linear-gradient(#c3bde9, #fee4ff); }
    html.dark .arona-splash .circle-path, html[theme='dark'] .arona-splash .circle-path { fill: #fee4ff; }
    html.dark .arona-splash .glow-color, html[theme='dark'] .arona-splash .glow-color { flood-color: #efe0fd; }

    /* BA-Motion 开屏皮肤：canvas 默认隐藏，挂 .arona-splash-ba 后盖满并藏掉 SVG。
       碎片期套件不画背景，用同款浅蓝渐变铺底防止底层业务区透出；
       幕板期由 canvas 自己铺满，揭开后整个容器 display:none 露出业务区。 */
    .arona-splash .arona-splash-canvas { display: none; position: absolute; inset: 0; width: 100%; height: 100%; }
    .arona-splash.arona-splash-ba { background: linear-gradient(160deg, #cfeaf6, #e8f2fb); }
    .arona-splash.arona-splash-ba svg { display: none; }
    .arona-splash.arona-splash-ba .arona-splash-canvas { display: block; }
    html.dark .arona-splash.arona-splash-ba, html[theme='dark'] .arona-splash.arona-splash-ba { background: linear-gradient(160deg, #cfeaf6, #e8f2fb); }

    /* ==================================================================
       Cursor 点击特效 (Cursor.astro)
       ================================================================== */
    .arona-click-canvas {
      position: fixed;
      top: 0; left: 0;
      width: 100vw; height: 100dvh;
      pointer-events: none;
      z-index: 9998;
    }
    @media (hover: none) { .arona-click-canvas { display: none !important; } }

    /* ==================================================================
       Spine 看板娘
       ==================================================================
       z-index 层级（数字越大越靠上）：
         9999 Splash 开屏        —— 必须在看板娘之上，加载完才淡出
         9998 点击烟花画布       —— 在看板娘之上，烟花要从角色身上散开
         999  移动端目录按钮     —— 浮层控件，压住角色无妨
         300  看板娘             —— 抬到 200 以上，避免被搜索弹窗(200)、
                                   回到顶部(100)、下拉子菜单(130)、导航(100) 压住
         200  搜索弹窗           —— 弹窗打开时应盖住页面内容，但看板娘是常驻交互物
       原来用的是 120/121，会被搜索弹窗(200)与下拉子菜单(130)盖住。 */
    .arona-spine-wrap {
      position: fixed;
      bottom: 25px;
      left: 3%;
      z-index: 300;
      /* 具体宽高由 SpinePlayer.js 的 layoutFor() 按视口与骨架比例算出后
         写进内联 style（每个骨架比例不同：arona 1:2.10、plana 1:1.92）。
         这里只给首屏占位值，JS 接管后会被覆盖。 */
      height: 45vh;
      min-height: 200px;
      width: auto;
      filter: drop-shadow(0 0 3px rgba(40, 42, 44, 0.42));
      cursor: pointer;
      /* 原来还带 bottom 0.3s —— 同样是布局动画，而 bottom 只在断点切换时
         由媒体查询改一次，过渡毫无意义。 */
      transition: opacity var(--arona-dur-base) var(--arona-ease-inout);
    }
    /* 窄屏时角色降透明度，避免挡住正文内容；鼠标移上去恢复不透明。
       参考站原版有这条 :hover 恢复规则，复刻时漏了，导致窄屏下角色永远是半透明的。 */
    .arona-spine-wrap:hover { opacity: 1 !important; }
    /* canvas 必须由 CSS 拉伸到容器尺寸：pixi 为了高清把 canvas 属性尺寸放大到 2 倍，
       若不加 !important，canvas 会以 2 倍像素尺寸显示（且容器宽度为 auto 时宽度为 0 而完全不可见）。 */
    .arona-spine-wrap canvas {
      display: block;
      width: 100% !important;
      height: 100% !important;
    }
    /* 窄屏降透明度避免挡正文，悬停恢复为 1（见上面的 :hover）。
       参考站是 0.7，这里用 0.85 —— 0.7 在浅色玻璃背景上明显发灰。 */
    @media (max-width: 1440px) { .arona-spine-wrap { opacity: 0.85; } }

    /* ===== 响应式 =====
       原来在 768px 直接 display:none，窄屏完全看不到角色；
       但手机上正是最想看角色的时候，所以改为保留显示、缩小 + 让位。
       移动端无 hover，:hover 规则不生效，故这里直接给足不透明度。 */
    @media (max-width: 768px) {
      .arona-spine-wrap {
        left: 0;
        bottom: 12px;
        opacity: 0.92;
        min-height: 140px;
        filter: drop-shadow(0 0 2px rgba(40, 42, 44, 0.34));
      }
    }
    /* 矮屏（横屏手机、开了开发者工具的桌面窗口）：
       45vh 会把角色顶出视口顶部，JS 侧已按视口高度封顶，这里再兜一层。 */
    @media (max-height: 560px) {
      .arona-spine-wrap { min-height: 120px; bottom: 8px; }
    }
    /* 超宽屏：角色贴左 3% 会离正文太远且可能顶到边缘内容，收到 2%。 */
    @media (min-width: 2200px) {
      .arona-spine-wrap { left: 2%; bottom: 40px; }
    }
    /* 触屏设备没有 hover，字幕气泡靠点击触发，
       给个更紧凑的内边距避免超出窄屏。 */
    @media (max-width: 768px) {
      .arona-spine-dialog {
        font-size: 15px;
        padding: 10px 16px;
        max-width: 78vw;
      }
    }
    .arona-spine-wrap.hidden { display: none !important; }

    /* 看板娘被关闭时的兜底恢复入口。
       .arona-spine-wrap.hidden 是 display:none !important，
       关掉后角色整个不渲染 —— 用户看到的就是「点看板娘没反应」，
       而唯一恢复途径是开汉堡面板或清缓存，隐蔽又难找。
       这个小按钮只在角色缺席时出现，位置贴近角色原本的左下角，
       低调不干扰浏览，但保证「关掉之后一定找得回来」。 */
    .arona-spine-restore {
      position: fixed;
      left: 24px;
      bottom: 24px;
      z-index: 300;
      width: 36px;
      height: 36px;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 0;
      border: solid 2px var(--foreground-color);
      border-radius: 50%;
      background: var(--foreground-color);
      color: var(--font-color-grey);
      font-size: 15px;
      cursor: pointer;
      opacity: 0.5;
      box-shadow: 0 0 8px rgba(var(--blue-shadow-color), 0.6);
      transition:
        opacity var(--arona-dur-fast) var(--arona-ease-inout),
        transform var(--arona-dur-base) var(--arona-ease-spring);
    }
    .arona-spine-restore:hover { opacity: 1; transform: scale(1.08); }
    .arona-spine-restore:focus-visible { outline: 2px solid var(--color-blue); outline-offset: 2px; }
    @media (max-width: 768px) { .arona-spine-restore { left: 12px; bottom: 12px; } }
    .arona-spine-dialog {
      position: fixed;
      z-index: 301;
      pointer-events: none;
      /* Liquid Glass 气泡：半透明 tint + 背景折射 + 折射描边 + 顶部内高光。
         原来是不透明白底，和整套玻璃语言脱节；现在角色说话时气泡会
         轻轻透出背后的画面，但仍保持足够不透明度让黑字清晰可读。 */
      background-color: var(--glass-tint-strong);
      -webkit-backdrop-filter: blur(var(--glass-blur)) saturate(var(--glass-saturate));
      backdrop-filter: blur(var(--glass-blur)) saturate(var(--glass-saturate));
      border: 1px solid var(--glass-border);
      box-shadow:
        inset 0 1px 0 var(--glass-highlight),
        0 8px 28px var(--glass-shadow);
      /* 深色模式下 --font-color-grey 是浅紫白，浅色下是深灰；
         用变量而非写死 #000，气泡文字才能跟着主题走。 */
      color: var(--font-color-grey);
      border-radius: 25px;
      padding: 12px 24px;
      line-height: 1.4;
      font-size: 18px;
      /* width 由 JS 按容器与视口算出并写入内联 style；
         没有 border-box 的话内联 width 不含 padding，气泡会比预期宽 48px 而溢出 */
      box-sizing: border-box;
      white-space: pre-wrap;
      word-wrap: break-word;
      filter: drop-shadow(0 0 3px rgba(36, 36, 36, 0.6));
    }

    /* ==================================================================
       SearchDialog 搜索
       ================================================================== */
    .arona-search-dialog {
      position: fixed;
      top: 0; left: 0;
      width: 100%; height: 100%;
      /* 400：搜索是模态弹窗，必须盖过看板娘(300)与它的对话框(301)，
         否则角色会浮在遮罩之上。 */
      z-index: 400;
      display: flex;
      justify-content: center;
      align-items: center;
    }
    .arona-search-dialog .dialog-cover {
      background: rgba(0, 0, 0, 0.614);
      /* 弹窗背后再虚化一层：让玻璃面板有真正的「折射对象」，
         否则背后是清晰页面，blur 看不出材质差异。 */
      -webkit-backdrop-filter: blur(6px) saturate(0.9);
      backdrop-filter: blur(6px) saturate(0.9);
      position: absolute;
      inset: 0;
      animation: arona-glass-cover-in var(--arona-dur-base) var(--arona-ease-out) both;
    }
    @keyframes arona-glass-cover-in {
      from { opacity: 0; }
      to { opacity: 1; }
    }
    .arona-search-dialog .dialog-content {
      position: relative;
      width: 90%;
      max-width: 768px;
      max-height: 80vh;
      /* Liquid Glass 面板：半透明 tint + 背景折射 + 一圈折射描边 +
         顶部内高光。背景色不再用不透明变量，否则玻璃会变成实心塑料。 */
      background-color: var(--glass-tint-strong);
      border: 1px solid var(--glass-border);
      border-radius: 24px;
      padding: 10px;
      overflow: hidden;
      display: flex;
      flex-direction: column;
      align-items: center;
      -webkit-backdrop-filter: blur(var(--glass-blur)) saturate(var(--glass-saturate));
      backdrop-filter: blur(var(--glass-blur)) saturate(var(--glass-saturate));
      box-shadow:
        inset 0 1px 0 var(--glass-highlight),
        inset 0 -1px 0 rgba(255, 255, 255, 0.12),
        0 20px 60px var(--glass-shadow);
      animation: arona-pop-up var(--arona-dur-base) var(--arona-ease-out) forwards;
    }
    /* 斜向折射光带：随弹窗出现轻轻扫过一次，模拟玻璃的镜面反光。
       独立伪元素不参与布局，也不会被 backdrop-filter 二次模糊。 */
    .arona-search-dialog .dialog-content::before {
      content: '';
      position: absolute;
      inset: 0;
      border-radius: inherit;
      pointer-events: none;
      background: linear-gradient(115deg, transparent 28%, var(--glass-sheen) 46%, transparent 64%);
      opacity: 0;
      z-index: 0;
      animation: arona-liquid-sweep 0.9s var(--arona-ease-out) 0.08s both;
    }
    .arona-search-dialog .dialog-content > * { position: relative; z-index: 1; }
    @keyframes arona-liquid-sweep {
      from { opacity: 0; transform: translateX(-35%); }
      35%  { opacity: 0.9; }
      to   { opacity: 0; transform: translateX(35%); }
    }
    @keyframes arona-pop-up {
      from { opacity: 0; transform: scale(0.9); }
      to { opacity: 1; transform: scale(1); }
    }
    .arona-search-dialog .dialog-header {
      width: 100%;
      height: 56px;
      display: flex;
      align-items: center;
      justify-content: center;
      position: relative;
      border-bottom: 3px solid var(--search-dialog-border);
      background-color: var(--search-dialog-header-bg);
      background-image: var(--deco2);
      background-repeat: no-repeat;
      background-position: left;
      background-size: contain;
    }
    .arona-search-dialog .title {
      font-weight: bold;
      font-size: 25px;
      border-bottom: 5px solid var(--font-color-gold);
      position: relative;
      z-index: 2;
    }
    .arona-search-dialog .close-btn {
      position: absolute;
      top: 0; right: 0;
      width: 56px; height: 56px;
      font-size: 36px;
      border: none;
      background: transparent;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 0;
      line-height: 1;
      color: var(--font-color-grey);
      transition:
        color var(--arona-dur-fast) var(--arona-ease-inout),
        transform var(--arona-dur-base) var(--arona-ease-spring);
    }
    .arona-search-dialog .close-btn:hover { color: var(--color-blue); background: transparent; transform: scale(1.1); }
    .arona-search-dialog input {
      width: 100%;
      height: 48px;
      margin: 10px;
      padding: 0 16px;
      box-sizing: border-box;
      background-color: var(--search-input-bg);
      border: 3px solid var(--search-input-border);
      border-radius: 6px;
      font-size: 16px;
      color: var(--font-color-grey);
      outline: none;
    }
    .arona-search-dialog input:focus { border-color: var(--color-blue); }
    .arona-search-dialog .search-list {
      width: 100%;
      min-height: 100px;
      max-height: 48vh;
      overflow-y: auto;
      box-sizing: border-box;
      background-color: var(--search-list-bg);
      border-radius: 6px 6px 16px 16px;
      padding: 20px;
      margin: 0;
      display: flex;
      flex-direction: column;
      gap: 16px;
      list-style: none;
    }
    .arona-search-dialog .empty { text-align: center; color: var(--font-color-grey); opacity: 0.7; padding: 40px 20px; font-size: 14px; }
    .arona-search-dialog .search-item {
      /* 每条结果是一枚「玻璃卡片」：用内阴影画描边而不是真 border，
         避免和左边 6px 色条打架、也避免 hover 时 1px 的布局跳动。 */
      background-color: var(--glass-tint);
      border-radius: 20px;
      border-left: solid 6px var(--pot-border-left);
      background-image: var(--deco1);
      background-size: contain;
      background-position: right;
      background-repeat: no-repeat;
      -webkit-backdrop-filter: blur(10px) saturate(1.4);
      backdrop-filter: blur(10px) saturate(1.4);
      box-shadow:
        inset 0 0 0 1px var(--glass-border),
        inset 0 1px 0 var(--glass-highlight),
        0 4px 16px var(--glass-shadow);
      /* 收窄 all：这里会变的只有位移、阴影、左边框色 */
      transition:
        transform var(--arona-dur-base) var(--arona-ease-out),
        box-shadow var(--arona-dur-base) var(--arona-ease-out),
        border-left-color var(--arona-dur-base) var(--arona-ease-inout);
      cursor: pointer;
      overflow: hidden;
      flex-shrink: 0;
    }
    .arona-search-dialog .search-item:hover {
      transform: translateY(-2px) scale(1.005);
      box-shadow:
        inset 0 0 0 1px var(--glass-highlight),
        inset 0 1px 0 var(--glass-highlight),
        0 10px 28px var(--glass-shadow);
    }
    .arona-search-dialog .search-item a { color: var(--font-color-grey); text-decoration: none; display: block; padding: 20px 24px; }
    .arona-search-dialog .item-title { font-size: 17px; font-weight: bold; display: block; }
    .arona-search-dialog .item-desc { font-size: 13px; opacity: 0.65; display: block; }

    /* ==================================================================
       文章页 (BlogPost.astro)
       ================================================================== */
    .arona-post-layout {
      display: flex;
      gap: 24px;
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 24px;
      box-sizing: border-box;
    }
    .arona-toc-sidebar { flex-shrink: 0; width: 260px; position: relative; }
    .arona-toc {
      position: sticky;
      top: 12px;
      width: 228px;
      max-height: calc(100vh - 140px);
      overflow-y: auto;
      overscroll-behavior: contain;
      padding: 16px;
      box-sizing: border-box;
      /* Liquid Glass 目录：背后是固定的站点背景图，blur 有东西可折射，
         所以这里比卡片更「玻璃」——半透明 + 高饱和 + 顶部亮边。 */
      background-color: var(--glass-tint-strong);
      background-image: linear-gradient(125deg, var(--glass-sheen), transparent 42%);
      border: 1px solid var(--glass-border);
      border-radius: 32px;
      -webkit-backdrop-filter: blur(var(--glass-blur)) saturate(var(--glass-saturate));
      backdrop-filter: blur(var(--glass-blur)) saturate(var(--glass-saturate));
      box-shadow:
        inset 0 1px 0 var(--glass-highlight),
        0 12px 32px var(--glass-shadow);
      color: var(--color-text-secondary);
      /* border 简写会把 border-width/style 也纳入插值，这里只换颜色；
         box-shadow 换肤时不变，去掉。 */
      transition:
        background-color var(--arona-dur-slow) var(--arona-ease-inout),
        border-color var(--arona-dur-slow) var(--arona-ease-inout);
    }
    .arona-toc::-webkit-scrollbar { width: 4px; }
    .arona-toc::-webkit-scrollbar-track { background: transparent; }
    .arona-toc::-webkit-scrollbar-thumb {
      background: var(--color-text-secondary);
      border-radius: 2px;
    }
    .arona-toc-header {
      margin-bottom: 12px;
      padding-bottom: 8px;
      border-bottom: 1px solid var(--color-border);
    }
    .arona-toc-title {
      font-size: 18px;
      font-weight: bold;
      color: var(--color-text-primary);
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }
    .arona-toc-list, .arona-toc-sub-list { list-style: none; padding: 0; margin: 0; }
    .arona-toc-item { margin: 4px 0; }
    /* h2 条目：加粗 + 非激活时淡化 */
    .arona-toc-level-2 > .arona-toc-link {
      font-weight: bold;
      color: var(--color-text-primary);
      opacity: 0.6;
    }
    .arona-toc-level-2.is-current-h2 > .arona-toc-link { opacity: 1; }
    .arona-toc-level-3 { padding-left: 12px; }
    /* 基础链接样式需排在 h2 规则之后，才能让 .active 药丸底色生效 */
    .arona-toc-link {
      display: block;
      padding: 6px 8px;
      font-size: 14px;
      line-height: 1.5;
      color: var(--color-text-secondary);
      text-decoration: none;
      border-radius: 6px;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      transition:
        color var(--arona-dur-fast) var(--arona-ease-inout),
        background-color var(--arona-dur-fast) var(--arona-ease-inout);
    }
    .arona-toc-level-3 .arona-toc-link { font-size: 12px; }
    .arona-toc-sub-list {
      max-height: 0;
      overflow: hidden;
      opacity: 0;
      /* max-height 是布局属性，DOM 结构决定了没法换成 transform
         （会把文字拉扁），但可以把 margin 从过渡里摘掉 ——
         4px 的间距跳变肉眼看不出来，却省掉每帧一次重排。
         时长收到 fast 档：max-height 给的是 500px 上限，实际内容往往
         只有 60~80px，过渡在前 15% 就跑完了，拖长只会显得「点了没反应」。 */
      transition:
        max-height var(--arona-dur-fast) var(--arona-ease-inout),
        opacity var(--arona-dur-fast) var(--arona-ease-inout);
    }
    .arona-toc-sub-list.is-visible { max-height: 500px; opacity: 1; margin: 4px 0 8px 0; }
    .arona-toc-link:hover {
      color: var(--color-blue);
      background-color: transparent;
      /* 内阴影画玻璃描边，不占布局、不会让文字跳动 */
      box-shadow: inset 0 0 0 1px var(--glass-border), inset 0 1px 0 var(--glass-highlight);
      -webkit-backdrop-filter: blur(8px);
      backdrop-filter: blur(8px);
    }
    .arona-toc-link.active {
      color: var(--color-blue);
      background-color: var(--glass-tint);
      box-shadow:
        inset 0 0 0 1px var(--glass-border),
        inset 0 1px 0 var(--glass-highlight),
        0 2px 10px var(--glass-shadow);
      -webkit-backdrop-filter: blur(10px) saturate(1.4);
      backdrop-filter: blur(10px) saturate(1.4);
      font-weight: 500;
    }
    .arona-toc-level-2 > .arona-toc-link.active {
      font-weight: bold;
      color: var(--color-blue);
      background-color: var(--glass-tint-strong);
      opacity: 1;
    }
    .arona-view-box {
      box-sizing: border-box;
      flex: 1;
      min-width: 0;
      position: relative;
      padding: 36px;
      border-radius: 32px;
      border: solid 2px var(--foreground-color);
      background: var(--foreground-color);
      box-shadow: 0 0 8px rgba(var(--blue-shadow-color), 0.8);
      /* background 是简写，会把 background-image 一起纳入过渡比对；
         这张大卡片只需要底色变化。box-shadow 换肤时不变，也去掉。 */
      transition: background-color var(--arona-dur-slow) var(--arona-ease-inout);
      max-width: calc(1200px - 260px - 24px);
    }
    .arona-post-layout.no-toc .arona-view-box { margin: 0 auto; max-width: 1200px; }
    @media (max-width: 1024px) {
      .arona-toc-sidebar { display: none; }
      .arona-view-box { margin: 0 auto; max-width: 1200px; }
    }
    @media (max-width: 768px) {
      .arona-view-box { padding: 24px; }
      .arona-post-layout { padding: 0 12px; }
    }

    .arona-content {
      background-image: linear-gradient(90deg, rgba(159, 219, 252, 0.15) 3%, transparent 0),
        linear-gradient(1turn, rgba(159, 219, 252, 0.15) 3%, transparent 0);
      background-size: 20px 20px;
      background-position: 50%;
    }
    html.dark .arona-content, html[theme='dark'] .arona-content {
      background-image: linear-gradient(90deg, rgba(207, 198, 254, 0.08) 3%, transparent 0),
        linear-gradient(1turn, rgba(207, 198, 254, 0.08) 3%, transparent 0);
    }
    .arona-content p { margin: 16px 0; line-height: 28px; color: var(--font-color-grey); }
    .arona-content blockquote {
      margin: 16px 0;
      border-left: 3px solid #5cd3ff;
      padding-left: 16px;
      background-color: rgba(92, 212, 255, 0.15);
      border-radius: 8px;
      /* 引用块玻璃：轻折射 + 内描边，正文 readability 优先，blur 减半 */
      -webkit-backdrop-filter: blur(calc(var(--glass-blur) / 2)) saturate(var(--glass-saturate));
      backdrop-filter: blur(calc(var(--glass-blur) / 2)) saturate(var(--glass-saturate));
      box-shadow: inset 0 0 0 1px var(--glass-border), inset 0 1px 0 var(--glass-highlight);
    }
    html.dark .arona-content blockquote, html[theme='dark'] .arona-content blockquote {
      background-color: rgba(157, 124, 216, 0.1);
      border-left: 3px solid #9d7cd8;
    }
    .arona-content blockquote > p { margin: 0; font-size: 16px; }
    .arona-content a { font-weight: 500; color: var(--color-blue); text-decoration: underline; text-underline-offset: 2px; }
    .arona-content strong { font-weight: bold; color: var(--font-color-grey); }
    .arona-content code {
      font-family: 'JetBrains Mono', monospace;
      border-radius: 3px;
      background-color: rgba(0, 0, 0, 0.05);
      padding: 2px 6px;
      color: var(--font-color-grey);
    }
    html.dark .arona-content code, html[theme='dark'] .arona-content code { background-color: rgba(255, 255, 255, 0.1); }
    .arona-content pre {
      position: relative;
      /* 保留浅底保证代码字符对比度，只加一层受控折射与玻璃描边 */
      background-color: rgba(239, 239, 239, 0.82);
      border: 1px solid var(--glass-border);
      border-radius: 16px;
      box-shadow:
        0 0 5px #c1c1c1,
        inset 0 0 0 1px var(--glass-highlight);
      -webkit-backdrop-filter: blur(calc(var(--glass-blur) / 2)) saturate(var(--glass-saturate));
      backdrop-filter: blur(calc(var(--glass-blur) / 2)) saturate(var(--glass-saturate));
      overflow: hidden;
      padding: 16px;
      margin: 16px 0;
    }
    html.dark .arona-content pre, html[theme='dark'] .arona-content pre {
      background-color: rgba(31, 31, 44, 0.82);
      border: 1px solid var(--glass-border);
      box-shadow: 0 0 5px rgba(0, 0, 0, 0.3), inset 0 0 0 1px var(--glass-highlight);
    }
    .arona-content pre code { background-color: transparent; padding: 0; line-height: 1.6; }
    .arona-content h1, .arona-content h2, .arona-content h3,
    .arona-content h4, .arona-content h5, .arona-content h6 {
      position: relative; font-weight: bold; color: var(--font-color-grey); margin: 0;
    }
    .arona-content h1 { line-height: 40px; font-size: 32px; margin-top: 24px; }
    .arona-content h2 {
      margin: 48px 0 16px; border-top: 2px solid #ced4da; padding-top: 24px;
      line-height: 32px; font-size: 24px;
    }
    html.dark .arona-content h2, html[theme='dark'] .arona-content h2 { border-top: 2px solid rgba(157, 124, 216, 0.3); }
    .arona-content h3 { margin: 32px 0 0; line-height: 28px; font-size: 20px; }
    .arona-content h4, .arona-content h5, .arona-content h6 { line-height: 24px; font-size: 16px; }
    .arona-content hr { border: 0; border-top: 2px dashed #ced4da; }
    html.dark .arona-content hr, html[theme='dark'] .arona-content hr { border-top: 2px dashed rgba(157, 124, 216, 0.3); }
    .arona-content ul, .arona-content ol { padding-left: 1.25rem; margin: 16px 0; color: var(--font-color-grey); }
    .arona-content ul { list-style: disc; }
    .arona-content ol { list-style: decimal; }
    .arona-content li + li { margin-top: 8px; }
    .arona-content table { width: 100%; border-collapse: collapse; border: 2px solid #cad4d5; }
    html.dark .arona-content table, html[theme='dark'] .arona-content table { border: 2px solid #383852; }
    .arona-content th, .arona-content td { padding: 10px; text-align: center; border-bottom: 2px solid #cad4d5; }
    .arona-content th { background-color: #e7f6fa; color: var(--btn-hover); }
    .arona-content td { background-color: #f7f7f6; color: #3c3e41; }
    .arona-content img { max-width: 100%; height: auto; border-radius: 8px; }

    /* 上一篇 / 下一篇 */
    .arona-post-nav { display: flex; justify-content: space-between; gap: 16px; max-width: 1200px; margin: 32px auto 0; padding: 0 24px; box-sizing: border-box; }
    .arona-post-nav a {
      display: flex; flex-direction: column; flex: 1; max-width: 50%;
      padding: 16px 20px; border-radius: 24px;
      /* Liquid Glass：两张翻页卡各自是一枚玻璃面板，间距里透出背景，
         视觉上像一个 GlassEffectContainer 里的两个独立玻璃体。 */
      background-color: var(--glass-tint-strong);
      background-image: linear-gradient(135deg, var(--glass-sheen), transparent 40%);
      border: 1px solid var(--glass-border);
      -webkit-backdrop-filter: blur(var(--glass-blur)) saturate(var(--glass-saturate));
      backdrop-filter: blur(var(--glass-blur)) saturate(var(--glass-saturate));
      box-shadow:
        inset 0 1px 0 var(--glass-highlight),
        0 8px 26px var(--glass-shadow);
      text-decoration: none;
      transition:
        transform var(--arona-dur-base) var(--arona-ease-out),
        box-shadow var(--arona-dur-base) var(--arona-ease-out),
        background-color var(--arona-dur-fast) var(--arona-ease-inout);
    }
    .arona-post-nav a:hover {
      transform: translateY(-3px);
      background-color: var(--glass-tint);
      box-shadow:
        inset 0 0 0 1px var(--glass-highlight),
        inset 0 1px 0 var(--glass-highlight),
        0 12px 32px var(--glass-shadow);
    }
    .arona-post-nav a.next { align-items: flex-end; text-align: right; margin-left: auto; }
    .arona-post-nav .nav-label { font-size: 14px; color: var(--color-blue); font-weight: 500; margin-bottom: 4px; }
    .arona-post-nav .nav-title { font-size: 16px; color: var(--font-color-grey); font-weight: bold; }

    /* ==================================================================
       侧边栏（NotionNext 自带，做 Arona 化）
       ================================================================== */
    .arona-sidebar .arona-side-card {
      /* relative 是给 ::after 鼠标高光当定位上下文用的 */
      position: relative;
      /* Liquid Glass：半透明底 + 折射描边 + 顶部内高光。
         底下有固定的站点背景图，backdrop-filter 有真实折射对象；
         鼠标跟随高光 ::after 与进场动画照常叠加在玻璃之上。
         不用 --glass-tint-strong：侧栏字多，保持较高不透明度护住可读性。 */
      background-color: var(--glass-tint);
      background-image: var(--glass-iridescent);
      border: 1px solid var(--glass-border);
      border-radius: 24px;
      -webkit-backdrop-filter: blur(var(--glass-blur)) saturate(var(--glass-saturate));
      backdrop-filter: blur(var(--glass-blur)) saturate(var(--glass-saturate));
      box-shadow:
        var(--glass-prism),
        inset 0 1px 0 var(--glass-highlight),
        0 8px 26px var(--glass-shadow);
      margin-bottom: 20px;
      overflow: hidden;
      color: var(--font-color-grey);
    }
    .arona-sidebar .arona-side-card .side-title {
      font-size: 15px; font-weight: bold; color: var(--font-color-grey);
      padding: 12px 16px; margin: 0;
      border-bottom: 1px solid rgba(var(--blue-shadow-color), 0.15);
    }
    .arona-sidebar .arona-side-card .side-body { padding: 8px 12px 12px; font-size: 14px; color: var(--font-color-grey); }
    .arona-sidebar .arona-side-list { list-style: none; padding: 0; margin: 0; }
    .arona-sidebar .arona-side-list li { padding: 4px 0; font-size: 14px; }
    .arona-sidebar a { color: var(--font-color-grey); text-decoration: none; }
    .arona-sidebar a:hover { color: var(--color-blue); }

    /* ==================================================================
       侧栏个人信息卡（排布参考 heo 主题 InfoCard.js）
       问候语+头像 / 昵称 / 公告 / 社交圆钮+了解更多
       ================================================================== */
    .arona-sidebar .arona-info-card { padding: 16px; }
    /* 问候语 + 头像同一行 */
    .arona-sidebar .arona-info-top {
      display: flex; align-items: flex-start; justify-content: space-between; gap: 10px;
    }
    .arona-sidebar .arona-greeting {
      flex: 1;
      text-align: left;
      font-size: 13px;
      line-height: 1.5;
      color: var(--font-color-grey);
      background-color: rgba(var(--blue-shadow-color), 0.08);
      border: none;
      border-radius: 12px;
      padding: 6px 10px;
      cursor: pointer;
      font-family: inherit;
      transition: background-color var(--arona-dur-fast) var(--arona-ease-inout);
    }
    .arona-sidebar .arona-greeting:hover { background-color: rgba(var(--blue-shadow-color), 0.16); }
    .arona-sidebar .arona-info-avatar {
      width: 40px; height: 40px;
      border-radius: 50%;
      object-fit: cover;
      flex-shrink: 0;
      border: 2px solid var(--foreground-color);
      box-shadow: 0 0 8px rgba(var(--blue-shadow-color), 0.6);
    }
    /* 昵称：大号加粗 */
    .arona-sidebar .arona-info-name {
      font-size: 24px;
      font-weight: 800;
      margin: 12px 0 0;
      color: var(--font-color-grey);
      line-height: 1.2;
    }
    /* 公告：卡内的一段正文 */
    .arona-sidebar .arona-info-notice { margin-top: 8px; }
    .arona-sidebar .arona-info-notice .notion-page { font-size: 14px; line-height: 1.7; color: var(--font-color-grey); }
    .arona-sidebar .arona-info-notice .notion-page p { margin: 0 0 6px; }
    .arona-sidebar .arona-info-notice .notion-page a,
    .arona-sidebar .arona-info-notice .notion-link { color: var(--color-blue); }
    /* 底部：社交圆钮 + 了解更多 */
    .arona-sidebar .arona-info-foot {
      display: flex; align-items: center; justify-content: space-between; gap: 10px;
      margin-top: 14px;
    }
    .arona-sidebar .arona-info-social { display: flex; align-items: center; gap: 8px; }
    .arona-sidebar .arona-info-social a {
      display: flex; align-items: center; justify-content: center;
      width: 32px; height: 32px;
      border-radius: 50%;
      font-size: 15px;
      color: var(--font-color-grey);
      background-color: rgba(var(--blue-shadow-color), 0.1);
      transition: background-color var(--arona-dur-fast) var(--arona-ease-inout), color var(--arona-dur-fast) var(--arona-ease-inout);
    }
    .arona-sidebar .arona-info-social a:hover {
      color: #fff;
      background-color: var(--btn-background);
    }
    .arona-sidebar .arona-info-more {
      display: flex; align-items: center; gap: 4px;
      font-size: 13px; font-weight: bold;
      padding: 6px 12px;
      border-radius: 16px;
      color: var(--font-color-grey);
      background-color: rgba(var(--blue-shadow-color), 0.1);
      transition: background-color var(--arona-dur-fast) var(--arona-ease-inout), color var(--arona-dur-fast) var(--arona-ease-inout);
    }
    .arona-sidebar .arona-info-more:hover { color: #fff; background-color: var(--btn-background); }

    /* 加入QQ群卡片 */
    .arona-sidebar .arona-qq-icon { margin-right: 6px; color: var(--color-blue); }
    .arona-sidebar .arona-qq-text { margin: 0 0 10px; font-size: 14px; line-height: 1.6; }
    .arona-sidebar .arona-qq-btn {
      display: block;
      text-align: center;
      padding: 8px 12px;
      border-radius: 16px;
      font-size: 14px;
      color: #fff;
      background-color: var(--btn-background);
      transition: background-color var(--arona-dur-fast) var(--arona-ease-inout), transform var(--arona-dur-base) var(--arona-ease-out);
    }
    .arona-sidebar .arona-qq-btn:hover {
      background-color: var(--btn-hover);
      color: #fff;
      transform: translateY(-1px);
    }

    /* ==================================================================
       侧栏萌站友链卡（异次元之旅 · travel.moe）
       接入方式取自官方说明：站点内放一个指向 travel.moe/go.html 的跳转入口。
       动画只用 transform / opacity / 颜色，时长与曲线统一走主题 token。
       ================================================================== */
    .arona-sidebar .arona-moe-card .arona-moe-icon {
      margin-right: 6px;
      color: var(--color-blue);
      display: inline-block;
      animation: arona-moe-twinkle 3.6s var(--arona-ease-inout) infinite;
    }
    .arona-sidebar .arona-moe-link {
      position: relative;
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 10px;
      border-radius: 16px;
      overflow: hidden;
      background-color: rgba(var(--blue-shadow-color), 0.08);
      transition:
        background-color var(--arona-dur-base) var(--arona-ease-inout),
        transform var(--arona-dur-base) var(--arona-ease-out);
    }
    .arona-sidebar .arona-moe-link:hover {
      background-color: rgba(var(--blue-shadow-color), 0.15);
      transform: translateY(-1px);
    }
    /* 星球图标：常态缓慢浮动，hover 弹一下 */
    .arona-sidebar .arona-moe-orb {
      flex-shrink: 0;
      width: 34px;
      height: 34px;
      display: grid;
      place-items: center;
      animation: arona-moe-float 4.2s var(--arona-ease-inout) infinite;
    }
    .arona-sidebar .arona-moe-orb img {
      width: 100%;
      height: 100%;
      object-fit: contain;
      transition: transform var(--arona-dur-base) var(--arona-ease-spring);
    }
    .arona-sidebar .arona-moe-link:hover .arona-moe-orb img {
      transform: scale(1.14) rotate(-8deg);
    }
    .arona-sidebar .arona-moe-copy {
      display: flex;
      flex-direction: column;
      gap: 2px;
      min-width: 0;
    }
    .arona-sidebar .arona-moe-copy strong {
      font-size: 13px;
      font-weight: 500;
      line-height: 1.4;
      color: var(--font-color-grey);
    }
    .arona-sidebar .arona-moe-copy em {
      font-style: normal;
      font-size: 11px;
      color: var(--color-blue);
      opacity: 0.85;
    }
    .arona-sidebar .arona-moe-arrow {
      margin-left: auto;
      flex-shrink: 0;
      color: var(--color-blue);
      opacity: 0;
      transform: translateX(-4px);
      transition:
        opacity var(--arona-dur-fast) var(--arona-ease-inout),
        transform var(--arona-dur-base) var(--arona-ease-out);
    }
    .arona-sidebar .arona-moe-link:hover .arona-moe-arrow {
      opacity: 1;
      transform: translateX(0);
    }
    /* 光带：hover 时从左扫到右，只动 transform / opacity */
    .arona-sidebar .arona-moe-shine {
      position: absolute;
      inset: 0;
      pointer-events: none;
      /* 浅色底用淡蓝光：纯白扫光在白色卡片上几乎看不见 */
      background: linear-gradient(
        105deg,
        transparent 30%,
        rgba(56, 168, 255, 0.32) 50%,
        transparent 70%
      );
      transform: translateX(-130%);
      opacity: 0;
    }
    html.dark .arona-sidebar .arona-moe-shine {
      background: linear-gradient(
        105deg,
        transparent 30%,
        rgba(255, 255, 255, 0.5) 50%,
        transparent 70%
      );
    }
    .arona-sidebar .arona-moe-link:hover .arona-moe-shine {
      animation: arona-moe-sweep 0.75s var(--arona-ease-out);
    }
    .arona-sidebar .arona-moe-btn {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 6px;
      margin-top: 10px;
      padding: 8px 12px;
      border-radius: 16px;
      font-size: 13px;
      color: #fff;
      background-color: var(--btn-background);
      transition:
        background-color var(--arona-dur-fast) var(--arona-ease-inout),
        transform var(--arona-dur-base) var(--arona-ease-spring);
    }
    .arona-sidebar .arona-moe-btn:hover {
      background-color: var(--btn-hover);
      color: #fff;
      transform: translateY(-1px) scale(1.01);
    }
    .arona-sidebar .arona-moe-btn-icon {
      transition: transform var(--arona-dur-base) var(--arona-ease-out);
    }
    .arona-sidebar .arona-moe-btn:hover .arona-moe-btn-icon {
      transform: translateX(2px) rotate(-10deg);
    }

    @keyframes arona-moe-float {
      0%, 100% { transform: translateY(0); }
      50% { transform: translateY(-3px); }
    }
    @keyframes arona-moe-twinkle {
      0%, 100% { opacity: 0.45; transform: scale(0.9); }
      50% { opacity: 1; transform: scale(1); }
    }
    @keyframes arona-moe-sweep {
      0% { transform: translateX(-130%); opacity: 0; }
      15% { opacity: 1; }
      100% { transform: translateX(130%); opacity: 0; }
    }

    /* ==================================================================
       阅读进度条
       ================================================================== */
    .arona-reading-progress {
      position: fixed; top: 0; left: 0;
      width: 100%; height: 3px;
      background: transparent; z-index: 101;
      opacity: 0; transition: opacity var(--arona-dur-base) var(--arona-ease-inout);
    }
    .arona-reading-progress.visible { opacity: 1; }
    .arona-reading-progress .fill {
      height: 100%;
      /* 宽度恒为 100%，进度靠 scaleX 表达（见 ReadingProgress.js）。
         原来改 width，滚动时每帧一次布局；现在是合成变换。 */
      width: 100%;
      transform: scaleX(0);
      transform-origin: 0 50%;
      background: var(--color-blue, #328cfa);
      /* 短过渡只为把两帧之间的跳变抹平，不能太长否则跟不上手指 */
      transition: transform 0.1s linear;
      will-change: transform;
    }

    /* 移动端 TOC 按钮（简化） */
    .arona-toc-mobile-btn {
      display: none;
      position: fixed; top: 80px; left: 50%; transform: translateX(-50%);
      z-index: 999; padding: 8px 16px;
      background: var(--foreground-color);
      border: solid 2px var(--foreground-color);
      border-radius: 20px;
      box-shadow: 0 2px 8px rgba(var(--blue-shadow-color), 0.6);
      color: var(--font-color-grey);
      font-size: 14px; font-weight: 500; cursor: pointer;
    }
    @media (max-width: 1024px) { .arona-toc-mobile-btn { display: flex; align-items: center; gap: 6px; } }

    /* ==================================================================
       列表标题 / 搜索栏 / 分类标签云 / 404
       ================================================================== */
    .arona-list-heading { padding-bottom: 32px; font-size: 24px; font-weight: bold; color: var(--font-color-grey); }
    .arona-search-bar { margin-bottom: 32px; }
    .arona-tag-cloud { display: flex; flex-wrap: wrap; gap: 10px; }
    .arona-cloud-item {
      display: inline-flex; align-items: center; gap: 6px;
      padding: 8px 16px; border-radius: 999px;
      color: var(--font-color-grey); text-decoration: none;
      /* Liquid Glass 胶囊：半透明 tint + 折射描边 + 顶部高光。
         扫光走 background-position 而不是伪元素 translateX ——
         内层 .arona-cloud-inner 的无限漂浮动画不能被溢出的伪元素干扰。 */
      background-color: var(--glass-tint-strong);
      background-image: linear-gradient(105deg, transparent 30%, var(--glass-sheen) 50%, transparent 70%);
      background-size: 220% 100%;
      background-position: 130% 0;
      border: 1px solid var(--glass-border);
      -webkit-backdrop-filter: blur(10px) saturate(1.4);
      backdrop-filter: blur(10px) saturate(1.4);
      box-shadow:
        inset 0 1px 0 var(--glass-highlight),
        0 4px 14px var(--glass-shadow);
      transition:
        transform var(--arona-dur-base) var(--arona-ease-out),
        color var(--arona-dur-fast) var(--arona-ease-inout),
        background-position 0.6s var(--arona-ease-out),
        box-shadow var(--arona-dur-base) var(--arona-ease-out);
    }
    .arona-cloud-item:hover {
      color: var(--color-blue);
      background-position: -30% 0;
      transform: translateY(-2px);
      box-shadow:
        inset 0 0 0 1px var(--glass-highlight),
        inset 0 1px 0 var(--glass-highlight),
        0 8px 22px var(--glass-shadow);
    }
    .arona-404 { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 24px; min-height: 50vh; text-align: center; }
    .arona-404-img { width: min(420px, 70vw); height: auto; border-radius: 24px; }
    .arona-404-text { color: var(--font-color-grey); }
    .arona-404-text h2 { font-size: 32px; display: flex; align-items: center; justify-content: center; margin: 0 0 8px; }

    /* ==================================================================
       Notion 内容容器适配（保留 NotionPage 渲染的既有功能）
       ================================================================== */
    #theme-arona .notion-page-content { color: var(--font-color-grey); }
    #theme-arona .notion-callout { border-radius: 16px; }

    /* Notion Bookmark（友链页 / 文章里的外链卡）玻璃化。
       原样式是 2px 实色边 + 3px 圆角、无底色无阴影，和arona玻璃语言脱节。
       用 #theme-arona 限定作用域，不影响其他主题；深浅色走 --glass-* token。 */
    #theme-arona .notion-bookmark {
      display: flex;
      background-color: var(--glass-tint);
      /* 换掉原来那条 0.78 白色斜切高光——浅色下会把卡片左半边刷白、
         和背景糊成一片。改用极薄虹彩薄膜，和命令面板/欢迎卡同语言。 */
      background-image: var(--glass-iridescent);
      border: 1px solid var(--glass-border);
      border-radius: 16px;
      /* 接回全局 token，不再硬编码 10px/1.4，跟随全站通透档同步 */
      -webkit-backdrop-filter: blur(var(--glass-blur)) saturate(var(--glass-saturate));
      backdrop-filter: blur(var(--glass-blur)) saturate(var(--glass-saturate));
      box-shadow:
        var(--glass-prism),
        inset 0 1px 0 var(--glass-highlight),
        0 6px 20px var(--glass-shadow);
      overflow: hidden;
      transition:
        transform var(--arona-dur-base) var(--arona-ease-out),
        box-shadow var(--arona-dur-base) var(--arona-ease-out),
        background-color var(--arona-dur-fast) var(--arona-ease-inout);
    }
    #theme-arona .notion-bookmark:hover {
      transform: translateY(-2px);
      background-color: var(--glass-tint-strong);
      box-shadow:
        var(--glass-prism),
        inset 0 0 0 1px var(--glass-highlight),
        inset 0 1px 0 var(--glass-highlight),
        0 12px 30px var(--glass-shadow);
    }
    #theme-arona .notion-bookmark > div { padding: 12px 16px 14px; }
    #theme-arona .notion-bookmark-title { color: var(--font-color-grey); font-weight: 600; }
    #theme-arona .notion-bookmark-link-text { color: var(--color-blue); opacity: 0.85; }

    /* ==================================================================
       全站响应式补丁
       ------------------------------------------------------------------
       放在文件末尾统一覆盖，而不是散落在各组件段落里。理由：
         · 各段落的 @media 只处理自己关心的断点，跨组件的溢出没人负责
           （实测：代码块 pre 在窄屏把内容裁掉、表格撑破容器、
             360px 屏上正文与侧栏整体右溢出 30px）；
         · 集中一处便于日后统一调整栅格与断点，不必逐段翻。
       设计原则：断点只看「布局是否换行」，不看设备名 ——
         1200 侧栏转纵向 / 1024 隐藏目录 / 900 header 收紧 /
         768 主断点 / 640 压缩留白 / 480 窄屏字号。
         比堆设备型号式断点更少冗余，也更容易预测。

       注意：这些规则必须放在文件末尾才能覆盖前面的同优先级声明。
    ================================================================== */

    /* ---------- 全局兜底 ----------
       任一子元素宽于视口时，页面会出现横向滚动条，
       移动端表现为「整页可横向拖动」，体验很差。
       用 clip 而非 hidden：hidden 会创建滚动容器，
       从而让 position: sticky 失效（TOC 依赖 sticky）。 */
    html, body { overflow-x: clip; }
    @supports not (overflow-x: clip) { html, body { overflow-x: hidden; } }

    /* flex/grid 子项补 min-width: 0 ——
       flex 子项默认 min-width:auto，内容（长单词、pre、表格）会把它撑破，
       只有显式归零才允许收缩。这是 flex 布局最常见的溢出来源。 */
    .arona-main-flex > *,
    .arona-post-layout > *,
    .arona-content-col,
    .arona-view-box,
    .arona-content,
    .arona-sidebar { min-width: 0; }

    /* ---------- 1200：侧栏转纵向 ----------
       原先要到 1024 才转；但 1024~1200 段侧栏仍占 288px，
       正文只剩 888px，而 900~1024 段更窄，转纵向更早更合理。 */
    @media (max-width: 1200px) {
      .arona-main-flex { flex-direction: column; }
      /* auto-fit + minmax：卡片数少于可放列数时（如 3 张卡放在 4 列的位置）
         不会留下空轨道，而是让已有列平分宽度。
         上限 1fr 不设固定列宽，卡片过少时整行铺满，
         故再给 480px 以上限制最大列数，避免超宽屏下单卡横跨整行。 */
      .arona-sidebar {
        width: 100%;
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
        gap: 16px;
        align-items: start;
      }
      .arona-sidebar > .arona-side-card { margin-bottom: 0; }
    }

    /* ---------- 1024：隐藏目录侧栏 ---------- */
    @media (max-width: 1024px) {
      .arona-toc-sidebar { display: none; }
      .arona-view-box,
      .arona-post-layout.no-toc .arona-view-box {
        margin: 0 auto;
        max-width: 100%;
      }
    }

    /* ---------- 900：header 菜单 ----------
       注意：原先这里写的是 .arona-header .search-box，
       但 arona 的 Header.js 根本没有 search-box 这个元素
       （搜索走 .arona-search-dialog 弹窗），那两条规则从未生效。
       900px 以下真正需要收紧的是菜单项间距与 logo 尺寸。 */
    @media (max-width: 900px) {
      .arona-header .menu ul { gap: clamp(6px, 1.6vw, 14px); }
      .arona-header .menu li a { padding: 8px 8px; font-size: 14px; }
      .arona-header .logo img { height: 26px; min-width: 26px; }
      /* nav 是 flex 且整体居中：logo / menu / 动作区三者总宽超过视口时，
         .menu 虽有 overflow-x:auto 仍会被 flex 挤出容器（实测 360px 下
         菜单末项右缘 365 > 360）。min-width:0 让它能缩到可用宽度，
         内部再由自己的 overflow-x:auto 滚动；logo 与动作区定宽不缩，
         保证居中组永远不会单向溢出。 */
      .arona-header .menu { min-width: 0; }
      .arona-header .hamburger { flex-shrink: 0; }
    }

    /* ---------- 768：主断点 ---------- */
    @media (max-width: 768px) {
      .arona-container { width: calc(100% - 24px); }
      .arona-view-box { padding: clamp(16px, 4vw, 24px); border-radius: 24px; }
      .arona-post-layout { padding: 0 12px; }
      /* 侧栏保持 auto-fit 不改：768px 时容器约 728px，
         auto-fit 放得下 2 列（每列 356px），比强制 1 列横跨 728px 更紧凑。
         minmax 的 260px 下限已保证卡片不会被压到读不清。 */

      /* 32px 的 h1 在 360px 屏上每行仅 9 字，视觉笨重；
         用 clamp 让 768→480 之间平滑收缩，不需要多档断点。 */
      .arona-content h1 { font-size: clamp(22px, 5.2vw, 28px); line-height: 1.4; }
      .arona-content h2 { font-size: clamp(19px, 4.4vw, 24px); }
      .arona-content h3 { font-size: clamp(17px, 4vw, 20px); }
      .arona-content p { line-height: 1.9; }

      /* 上一篇/下一篇两列并排时，每列不足 150px，中文标题逐字换行 */
      .arona-post-nav { flex-direction: column; gap: 12px; }
      .arona-post-nav-item { max-width: 100%; }
    }

    /* ---------- 900：平板竖屏，侧栏收为两列 ----------
       900px 下 auto-fit 用 260px 下限会排出 3 列（每列 263px），
       侧栏卡片（如公告正文、目录树）在这个宽度下读起来局促。
       提高下限到 300px 使其降为 2 列。 */
    @media (max-width: 900px) {
      .arona-sidebar { grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); }
    }

    /* ---------- 640：压缩留白 ---------- */
    @media (max-width: 640px) {
      .arona-container { width: calc(100% - 16px); }
      .arona-view-box { padding: 16px 14px; border-radius: 18px; }
      .arona-content blockquote { padding-left: 14px; }
      .arona-content th, .arona-content td { padding: 8px 6px; }
      /* 640 以下容器已不足 300px + gap，只能单列 */
      .arona-sidebar { grid-template-columns: 1fr; }
    }

    /* ---------- 480：窄屏字号与圆角 ---------- */
    @media (max-width: 480px) {
      .arona-content h1 { font-size: 21px; }
      .arona-content h2 { font-size: 18px; }
      .arona-content h3 { font-size: 16px; }
      .arona-content p { font-size: 15px; line-height: 1.9; }
      .arona-content pre { padding: 12px; border-radius: 12px; }
      .arona-content img { border-radius: 6px; }
      .arona-side-card { padding: 16px 14px; }
      /* 窄屏把图标间距收回到 10px：logo(32) + 搜索(43) + 主题(32) +
         汉堡(44) + 3×gap，14px 时总宽在 360px 下会挤，10px 留出余量。 */
      .arona-header .nav-actions { gap: 10px; }
    }

    /* ---------- 矮屏（横屏手机 / 矮窗口） ----------
       header 用 75vh，横屏时 75vh 可能只有 160px，正文被挤出首屏。 */
    @media (max-height: 560px) {
      .arona-header,
      .arona-banner { height: 56vh; min-height: 56vh; }
      .arona-banner.postViewer { height: 40vh; }
      .arona-toc { max-height: calc(100vh - 110px); }
    }
    @media (max-height: 420px) {
      .arona-header,
      .arona-banner { height: 46vh; min-height: 46vh; }
    }

    /* ---------- 超宽屏 ----------
       容器封顶 1200px 后，超宽屏两侧大片留白，
       而看板娘贴在 3% 处离正文很远。放宽到 1440px。 */
    @media (min-width: 2000px) {
      .arona-container,
      .arona-view-box,
      .arona-post-layout.no-toc .arona-view-box,
      .arona-post-nav { max-width: 1440px; }
    }

    /* ---------- 长内容溢出防护（实测修复） ----------
       .arona-content pre 原本是 overflow: hidden，
       代码块超宽时内容被直接裁掉、无法滚动（等于内容丢失）。
       改为 auto：超宽时出现横向滚动条。
       table 改为 display:block + overflow-x:auto 才有滚动容器，
       table 本身需保持 table 布局才能对齐列，故白名单 nowrap。 */
    .arona-content pre {
      overflow-x: auto;
      overflow-y: hidden;
      -webkit-overflow-scrolling: touch;
      max-width: 100%;
    }
    .arona-content pre code {
      display: block;
      white-space: pre;
      width: max-content;
      min-width: 100%;
    }
    .arona-content table {
      display: block;
      overflow-x: auto;
      max-width: 100%;
      white-space: nowrap;
    }
    @media (max-width: 768px) {
      .arona-content table { white-space: normal; }
    }
    /* 行内代码、长链接、连续英文（URL / hash / 报错栈）
       是窄屏溢出的最常见来源，允许在任意位置断行。 */
    .arona-content code,
    .arona-content a {
      overflow-wrap: anywhere;
      word-break: break-word;
    }
    .arona-content p,
    .arona-content li { overflow-wrap: break-word; }

    /* 减少动态效果
       ------------------------------------------------------------------
       全局兜底：把动画/过渡压到「一帧内结束」。这比逐条写
       @media (prefers-reduced-motion) 覆盖更可靠 —— 以后新增的动效
       自动被覆盖，不会漏。
       另外两处必须显式处理：
         · ::view-transition-* 是浏览器顶层的过渡伪元素，不在 * 的范围内，
           不写这条的话主题切换的圆形揭幕仍会照常播；
         · 平滑滚动同样属于「动态效果」，一并关掉。 */
    @media (prefers-reduced-motion: reduce) {
      *, *::before, *::after {
        animation-duration: 0.001ms !important;
        animation-delay: 0ms !important;
        animation-iteration-count: 1 !important;
        transition-duration: 0.001ms !important;
        transition-delay: 0ms !important;
        scroll-behavior: auto !important;
      }
      ::view-transition-group(*),
      ::view-transition-old(*),
      ::view-transition-new(*) {
        animation: none !important;
      }
    }

    ${uiCSS}
    ${motionCSS}
    ${themeConsoleStyle('arona', CONFIG)}
  `}</style>
}

/* ====================================================================
   2026-11-07 新增动效（03 / 04 / 05 / 07 / 08）的样式段

   拆成独立字符串由 Style 按开关注入，理由有两条：
   · 每个开关都能真正把规则从页面里摘掉，而不是靠 display:none 盖住；
   · 后续要单独回退某一组动效，删一段即可，不会碰到主体样式表。

   统一约束：只用 transform / opacity（颜色仅作为静态背景，不进过渡），
   时长与曲线全部走 --arona-dur-* / --arona-ease-*，
   prefers-reduced-motion 由文件末尾的全局 !important 压制兜住。
   ==================================================================== */
const MOTION_CSS = {
  /* 03 路由转场淡入 + 顶部细进度线
     .arona-main 是整块主内容；headlessui 的 <Transition> 作用在它的子节点上，
     父子各管一层 opacity，不会互相覆盖。 */
  route: `
    .arona-route-progress {
      position: fixed; top: 0; left: 0; right: 0; height: 2px;
      background: var(--color-blue);
      transform: scaleX(0); transform-origin: left center;
      opacity: 0; pointer-events: none; z-index: 9999;
    }
    html.arona-route-leaving .arona-route-progress {
      opacity: 1;
      animation: arona-route-bar var(--arona-dur-slow) var(--arona-ease-out) forwards;
    }
    html.arona-route-done .arona-route-progress {
      animation: arona-route-bar-done var(--arona-dur-fast) var(--arona-ease-out) forwards;
    }
    @keyframes arona-route-bar {
      from { transform: scaleX(0); }
      to   { transform: scaleX(0.75); }
    }
    @keyframes arona-route-bar-done {
      from { transform: scaleX(0.75); opacity: 1; }
      to   { transform: scaleX(1);    opacity: 0; }
    }
    .arona-main {
      transition:
        opacity var(--arona-dur-fast) var(--arona-ease-inout),
        transform var(--arona-dur-fast) var(--arona-ease-out);
    }
    html.arona-route-leaving .arona-main {
      opacity: 0.35;
      transform: translateY(-6px);
    }
    html.arona-route-entering .arona-main {
      animation: arona-route-in var(--arona-dur-base) var(--arona-ease-out) backwards;
    }
    @keyframes arona-route-in {
      from { opacity: 0; transform: translateY(10px); }
      to   { opacity: 1; transform: translateY(0); }
    }
  `,

  /* 04 目录当前章节指示条
     位置/高度由 Catalog.js 写进 --arona-toc-y / --arona-toc-s，
     这里只负责把它们变成 transform，绝不碰 top / height。 */
  toc: `
    .arona-toc-body { position: relative; }
    .arona-toc-indicator {
      position: absolute; left: 0; top: 0;
      width: 3px; height: 24px; border-radius: 2px;
      background: var(--color-blue);
      opacity: 0;
      transform: translateY(var(--arona-toc-y, 0px)) scaleY(var(--arona-toc-s, 1));
      transform-origin: top center;
      transition:
        transform var(--arona-dur-base) var(--arona-ease-out),
        opacity var(--arona-dur-fast) var(--arona-ease-inout);
      pointer-events: none; z-index: 2;
    }
    .arona-toc-indicator.is-ready { opacity: 1; }
  `,

  /* 05 点击涟漪
     层与波纹都是 ClickRipple.js 动态创建的自有节点，
     overflow 只加在层上，不碰被点控件的定位与裁剪。 */
  ripple: `
    .arona-ripple-layer {
      position: fixed; overflow: hidden; pointer-events: none; z-index: 9998;
    }
    .arona-ripple-wave {
      position: absolute; border-radius: 50%;
      background: var(--color-blue);
      transform: translate(-50%, -50%) scale(0);
      opacity: 0.28;
      animation: arona-ripple var(--arona-dur-slow) var(--arona-ease-out) forwards;
    }
    @keyframes arona-ripple {
      to { transform: translate(-50%, -50%) scale(1); opacity: 0; }
    }
  `,

  /* 07 标题下方细线绘制
     .arona-list-heading 参与滚动进场，线必须等它 .arona-revealed 后再画，
     否则会在 opacity:0 期间把动画白播掉；JS 未启用时基础态是 scaleX(1)，
     内容永远不会少一条线。 */
  heading: `
    .arona-list-heading,
    .arona-sidebar .arona-side-card .side-title { position: relative; }
    .arona-toc-title { position: relative; display: inline-block; }
    .arona-list-heading::after,
    .arona-sidebar .arona-side-card .side-title::after,
    .arona-toc-title::after {
      content: ''; position: absolute; left: 0;
      width: 42px; height: 2px; border-radius: 2px;
      background: var(--color-blue);
      transform-origin: left center;
      transform: scaleX(1);
    }
    .arona-list-heading::after { bottom: 14px; }
    .arona-sidebar .arona-side-card .side-title::after,
    .arona-toc-title::after { bottom: -6px; }
    html.arona-reveal-on .arona-list-heading::after { transform: scaleX(0); }
    html.arona-reveal-on .arona-list-heading.arona-revealed::after {
      animation: arona-line-draw var(--arona-dur-slow) var(--arona-ease-out) var(--arona-reveal-delay, 0ms) forwards;
    }
    .arona-sidebar .arona-side-card .side-title::after,
    .arona-toc-title::after {
      animation: arona-line-draw var(--arona-dur-slow) var(--arona-ease-out) 120ms backwards;
    }
    .arona-toc-title {
      animation: arona-title-in var(--arona-dur-base) var(--arona-ease-out) backwards;
    }
    @keyframes arona-line-draw {
      from { transform: scaleX(0); }
      to   { transform: scaleX(1); }
    }
    @keyframes arona-title-in {
      from { opacity: 0; transform: translateY(6px); }
      to   { opacity: 1; transform: translateY(0); }
    }
  `,

  /* 08 标签云错相漂浮
     浮动挂在内层 .arona-cloud-inner：外层 .arona-cloud-item 的
     arona-reveal-up（进场）和 hover 的 translateY(-2px) 都在用 transform，
     同一元素上再叠一个无限 animation 会把它们全盖掉。 */
  tagFloat: `
    .arona-cloud-inner {
      display: inline-flex; align-items: center; gap: 6px;
      animation: arona-cloud-float 3.6s var(--arona-ease-inout) infinite alternate;
    }
    .arona-tag-cloud .arona-cloud-item:nth-child(4n+2) .arona-cloud-inner {
      animation-duration: 4.2s; animation-delay: -0.9s;
    }
    .arona-tag-cloud .arona-cloud-item:nth-child(4n+3) .arona-cloud-inner {
      animation-duration: 3.2s; animation-delay: -1.8s;
    }
    .arona-tag-cloud .arona-cloud-item:nth-child(4n+4) .arona-cloud-inner {
      animation-duration: 4.6s; animation-delay: -0.5s;
    }
    .arona-tag-cloud .arona-cloud-item:hover .arona-cloud-inner {
      animation-play-state: paused;
    }
    @keyframes arona-cloud-float {
      from { transform: translateY(2.5px); }
      to   { transform: translateY(-2.5px); }
    }
  `,

  /* 09 指针柔光 + 玻璃卡片磁吸倾斜
     ------------------------------------------------------------------
     柔光挂成 #theme-arona::before，而不是新加一层 DOM：
     伪元素是根元素的第一个子层，天然压在卡片之下 —— 既不用为层级
     写 z-index 战争，也不会多一个节点参与 diff。
     坐标 --arona-pointer-x / -y 由 PointerGlow.js 每帧写一次（px），
     这里是纯 background 取值，不做任何过渡 —— 光斑「跟手」靠的是
     渐变中心移动，不是动画，所以不会掉帧。

     倾斜必须并进已有的 hover transform：.arona-post-card:hover 在主体
     样式里写的是 translateY(-4px)，同属性写两条规则后写的赢，
     分开写会把浮升效果整条盖掉。perspective 也写在 transform 里
     而不是给容器加透视 —— 后者会新增包含块与层叠上下文。 */
  pointer: `
    #theme-arona::before {
      content: '';
      position: fixed;
      inset: 0;
      pointer-events: none;
      z-index: 0;
      background: radial-gradient(
        520px circle at var(--arona-pointer-x, 50%) var(--arona-pointer-y, -20%),
        rgba(18, 138, 250, 0.1),
        transparent 62%
      );
      opacity: 0;
      transition: opacity var(--arona-dur-slow) var(--arona-ease-out);
    }
    html.dark #theme-arona::before,
    html[theme='dark'] #theme-arona::before {
      background: radial-gradient(
        520px circle at var(--arona-pointer-x, 50%) var(--arona-pointer-y, -20%),
        rgba(147, 197, 253, 0.1),
        transparent 62%
      );
    }
    #theme-arona.arona-pointer-on::before { opacity: 1; }

    .arona-post-card { --arona-tilt-x: 0deg; --arona-tilt-y: 0deg; }
    .arona-sidebar .arona-side-card {
      --arona-tilt-x: 0deg; --arona-tilt-y: 0deg;
      transform: perspective(900px) rotateX(var(--arona-tilt-x)) rotateY(var(--arona-tilt-y));
      transition: transform var(--arona-dur-slow) var(--arona-ease-out);
    }
    /* 必须带 translateY(-4px)：这条规则后写，会把主体样式里
       那条 hover 完全顶掉，不写就等于取消浮升。 */
    .arona-post-card:hover {
      transform: perspective(900px) translateY(-4px)
        rotateX(var(--arona-tilt-x)) rotateY(var(--arona-tilt-y));
    }
    /* 上面那条是同权重、后写的，会盖掉主体样式里 reduced-motion 的
       「hover 不位移」兜底 —— 必须在这里再压一次，否则开了系统
       「减少动态效果」的用户 hover 依旧会浮起来。 */
    @media (prefers-reduced-motion: reduce) {
      .arona-post-card:hover,
      .arona-sidebar .arona-side-card { transform: none; }
    }
  `,

  /* 10 阅读流：段落焦点提亮 + 正文大块落定
     ------------------------------------------------------------------
     焦点段落由 ReadingFlow.js 打 .is-reading（IO 只在视口中线附近
     那条窄带里命中），这里只做颜色过渡 —— color 不触发重排，
     整篇几百段一起换色也不会掉帧。

     正文图片 / 代码块 / figure 的初始隐藏态挂在 html.arona-reading-on
     之下，而这个类由 JS 扫完一轮之后才加：脚本没跑内容就是正常可见的，
     不会出现「图片永远透明」。 */
  reading: `
    #theme-arona { --arona-reading-color: #1f2a36; }
    html.dark #theme-arona,
    html[theme='dark'] #theme-arona { --arona-reading-color: #ececf8; }

    #article-wrapper p,
    #article-wrapper li,
    #article-wrapper blockquote {
      transition: color var(--arona-dur-slow) var(--arona-ease-inout);
    }
    #article-wrapper .is-reading { color: var(--arona-reading-color); }

    html.arona-reading-on #article-wrapper figure,
    html.arona-reading-on #article-wrapper pre,
    html.arona-reading-on #article-wrapper img {
      opacity: 0;
      transform: scale(1.02) translateY(10px);
      transition:
        opacity var(--arona-dur-slow) var(--arona-ease-out),
        transform var(--arona-dur-slow) var(--arona-ease-out);
    }
    html.arona-reading-on #article-wrapper .is-in {
      opacity: 1;
      transform: none;
    }
  `,

  /* 11 细节呼吸：卡片图标弹跳 / 归档描线 / 数字滚动
     ------------------------------------------------------------------
     图标弹跳与归档线都是一次性 animation，播完即失效 ——
     不占 transform，之后 hover 的过渡照常接管。
     归档条目左侧那条竖线原来是 tailwind 的 border-l-2（静态色），
     这里把 border 让出去（设为透明），改用 ::before 从顶端 scaleY 生长，
     两者不会叠成一条双线。 */
  detail: `
    .arona-revealed .meta-info-bar .meta-icon i {
      display: inline-block;
      animation: arona-icon-pop var(--arona-dur-base) var(--arona-ease-spring) backwards;
    }
    .arona-revealed .meta-info-bar .meta-icon:nth-of-type(2) i { animation-delay: 60ms; }
    .arona-revealed .meta-info-bar .meta-icon:nth-of-type(3) i { animation-delay: 120ms; }
    @keyframes arona-icon-pop {
      0%   { opacity: 0; transform: scale(0.7) rotate(-8deg); }
      60%  { opacity: 1; transform: scale(1.12) rotate(2deg); }
      100% { opacity: 1; transform: scale(1) rotate(0deg); }
    }

    .arona-archive-title { position: relative; }
    .arona-archive-title::after {
      content: '';
      position: absolute; left: 0; bottom: 0;
      width: 42px; height: 2px; border-radius: 2px;
      background: var(--color-blue);
      transform-origin: left center;
      animation: arona-detail-line var(--arona-dur-slow) var(--arona-ease-out) backwards;
    }
    @keyframes arona-detail-line {
      from { transform: scaleX(0); }
      to   { transform: scaleX(1); }
    }

    .arona-archive-item { position: relative; border-left-color: transparent !important; }
    .arona-archive-item::before {
      content: '';
      /* left 取 -2px：绝对定位的参照是 padding box，而原来那条竖线
         是 2px 的 border-left，长在 padding box 之外。不减这一下，
         新线会比原来右移 2px，和上下条目对不齐。 */
      position: absolute; left: -2px; top: 0; bottom: 0;
      width: 2px; border-radius: 1px;
      background: var(--color-blue);
      transform-origin: top center;
      animation: arona-archive-line var(--arona-dur-base) var(--arona-ease-out) backwards;
    }
    @keyframes arona-archive-line {
      from { transform: scaleY(0); }
      to   { transform: scaleY(1); }
    }
    .arona-archive-item:nth-child(2)::before { animation-delay: 50ms; }
    .arona-archive-item:nth-child(3)::before { animation-delay: 100ms; }
    .arona-archive-item:nth-child(4)::before { animation-delay: 150ms; }
    .arona-archive-item:nth-child(5)::before { animation-delay: 200ms; }
    .arona-archive-item:nth-child(6)::before { animation-delay: 250ms; }
    .arona-archive-item:nth-child(7)::before { animation-delay: 300ms; }
    .arona-archive-item:nth-child(8)::before { animation-delay: 350ms; }
    .arona-archive-item:nth-child(n+9)::before { animation-delay: 400ms; }

    .arona-count {
      display: inline-block;
      font-variant-numeric: tabular-nums;
    }
  `,

  /* 12 链接微交互：正文下划线划入 + 标题锚点浮现
     ------------------------------------------------------------------
     行内链接可能跨行折行，::after 伪元素只会画在最后一个行盒上，
     所以用 background 渐变线做下划线 —— background-size 只触发重绘
     （paint），不触发重排（layout），是本动效体系里唯一的例外，
     其余仍全是 transform / opacity。
     标题 # 锚点是 react-notion-x 自带的 .notion-hash-link（在标题
     内部、标题文字之前渲染），这里用 flex + order 把它挪到文字后面，
     hover 时才浮现；点击复制由 LinkMicro.js 负责。 */
  linkMicro: `
    .arona-content a:not(.notion-hash-link) {
      text-decoration: none;
      background-image: linear-gradient(currentColor, currentColor);
      background-repeat: no-repeat;
      background-position: 0 100%;
      background-size: 0% 1.5px;
      transition: background-size var(--arona-dur-base) var(--arona-ease-out);
    }
    .arona-content a:not(.notion-hash-link):hover {
      background-size: 100% 1.5px;
    }
    /* 标题结构：[div.notion-header-anchor(空，滚动锚点)] [a.notion-hash-link] [span.notion-h-title]
       flex 重排后视觉顺序变为 文字 → # ；header-anchor 绝对定位不占位。 */
    .arona-content .notion-h { display: flex; align-items: baseline; }
    .arona-content .notion-h .notion-header-anchor {
      position: absolute;
      width: 0; height: 0; overflow: hidden;
    }
    .arona-content .notion-h .notion-hash-link {
      order: 2;
      margin-left: 8px;
      color: var(--color-blue);
      opacity: 0;
      transform: translateX(-4px);
      transition:
        opacity var(--arona-dur-fast) var(--arona-ease-out),
        transform var(--arona-dur-fast) var(--arona-ease-out);
    }
    .arona-content .notion-h:hover .notion-hash-link,
    .arona-content .notion-h .notion-hash-link:focus-visible {
      opacity: 1;
      transform: none;
    }
    .arona-content .notion-h .notion-hash-link svg { width: 14px; height: 14px; display: block; }
    /* 复制成功的提示条（LinkMicro.js 动态插入，播完自动移除） */
    .arona-copy-tip {
      position: absolute;
      right: 0; top: calc(100% + 2px);
      font-size: 12px; line-height: 1;
      padding: 5px 8px; border-radius: 8px;
      background: var(--color-blue);
      color: #fff;
      white-space: nowrap;
      pointer-events: none;
      opacity: 0;
      animation: arona-copy-tip var(--arona-dur-slow) var(--arona-ease-out) forwards;
      z-index: 20;
    }
    @keyframes arona-copy-tip {
      0%   { opacity: 0; transform: translateY(4px); }
      15%  { opacity: 1; transform: translateY(0); }
      75%  { opacity: 1; transform: translateY(0); }
      100% { opacity: 0; transform: translateY(-4px); }
    }
  `,

  /* 13 导航子菜单逐项错峰
     ------------------------------------------------------------------
     桌面端用 transition-delay：延迟只定义在 :hover 展开态里，
     鼠标离开时兜底规则（无延迟）接管 → 关闭瞬时、打开错峰。
     整段包在 @media (hover:hover) 里 —— 触屏设备（含触屏宽屏的点击
     展开态）不走这里的 transition，否则不展开态的 opacity:0 会把它藏死。
     移动端抽屉用 animation：display:none→block 会让 animation
     重新播放，天然就是「每次展开都重放」。 */
  navStagger: `
    @media (hover: hover) {
      .arona-header .menu li.has-sub > .sub-menu li {
        opacity: 0;
        transform: translateY(6px);
        transition:
          opacity var(--arona-dur-fast) var(--arona-ease-out),
          transform var(--arona-dur-fast) var(--arona-ease-out);
      }
      .arona-header .menu li.has-sub:hover > .sub-menu li,
      .arona-header .menu li.has-sub:focus-within > .sub-menu li {
        opacity: 1;
        transform: none;
        transition-delay: 0ms;
      }
      .arona-header .menu li.has-sub:hover > .sub-menu li:nth-child(2),
      .arona-header .menu li.has-sub:focus-within > .sub-menu li:nth-child(2) { transition-delay: 45ms; }
      .arona-header .menu li.has-sub:hover > .sub-menu li:nth-child(3),
      .arona-header .menu li.has-sub:focus-within > .sub-menu li:nth-child(3) { transition-delay: 90ms; }
      .arona-header .menu li.has-sub:hover > .sub-menu li:nth-child(4),
      .arona-header .menu li.has-sub:focus-within > .sub-menu li:nth-child(4) { transition-delay: 135ms; }
      .arona-header .menu li.has-sub:hover > .sub-menu li:nth-child(5),
      .arona-header .menu li.has-sub:focus-within > .sub-menu li:nth-child(5) { transition-delay: 180ms; }
      .arona-header .menu li.has-sub:hover > .sub-menu li:nth-child(n+6),
      .arona-header .menu li.has-sub:focus-within > .sub-menu li:nth-child(n+6) { transition-delay: 225ms; }
    }

    .arona-header.menu-drawer-open .menu li.sub-expanded > .sub-menu li {
      animation: arona-sub-item var(--arona-dur-base) var(--arona-ease-out) backwards;
    }
    .arona-header.menu-drawer-open .menu li.sub-expanded > .sub-menu li:nth-child(2) { animation-delay: 45ms; }
    .arona-header.menu-drawer-open .menu li.sub-expanded > .sub-menu li:nth-child(3) { animation-delay: 90ms; }
    .arona-header.menu-drawer-open .menu li.sub-expanded > .sub-menu li:nth-child(4) { animation-delay: 135ms; }
    .arona-header.menu-drawer-open .menu li.sub-expanded > .sub-menu li:nth-child(n+5) { animation-delay: 180ms; }
    @keyframes arona-sub-item {
      from { opacity: 0; transform: translateY(-4px); }
      to   { opacity: 1; transform: none; }
    }

    /* 汉堡面板（DropdownMenu）展开时条目同样错峰 */
    .arona-dropdown[data-show='true'] .menu-content > * {
      animation: arona-sub-item var(--arona-dur-base) var(--arona-ease-out) backwards;
    }
    .arona-dropdown[data-show='true'] .menu-content > *:nth-child(2) { animation-delay: 45ms; }
    .arona-dropdown[data-show='true'] .menu-content > *:nth-child(3) { animation-delay: 90ms; }
    .arona-dropdown[data-show='true'] .menu-content > *:nth-child(n+4) { animation-delay: 135ms; }
  `,

  /* 14 404 页彩蛋：图片漂浮 + 数字弹入 + 文案逐字浮现
     ------------------------------------------------------------------
     页面 3 秒后自动跳回首页（index.js Layout404 的 setTimeout），
     所以全部延迟压在 1.3s 内完成。图片漂浮是无限循环，
     动画时长需要超过 token 的三档，写死 2.6s（与 Splash 呼吸同理）。 */
  egg404: `
    .arona-404-img {
      animation: arona-404-float 2.6s ease-in-out infinite alternate;
    }
    @keyframes arona-404-float {
      from { transform: translateY(0) rotate(0deg); }
      to   { transform: translateY(-8px) rotate(-0.6deg); }
    }
    .arona-404-digit {
      display: inline-block;
      animation: arona-404-pop var(--arona-dur-slow) var(--arona-ease-spring) backwards;
    }
    .arona-404-digit:nth-child(2) { animation-delay: 110ms; }
    .arona-404-digit:nth-child(3) { animation-delay: 220ms; }
    @keyframes arona-404-pop {
      0%   { opacity: 0; transform: translateY(16px) scale(0.8); }
      60%  { opacity: 1; transform: translateY(-3px) scale(1.08); }
      100% { opacity: 1; transform: none; }
    }
    .arona-404-char {
      display: inline-block;
      animation: arona-404-char-in var(--arona-dur-base) var(--arona-ease-out) backwards;
    }
    @keyframes arona-404-char-in {
      from { opacity: 0; transform: translateY(8px); }
      to   { opacity: 1; transform: none; }
    }
  `,

  /* 大事记长轴（2026-11-28，日志页顶部）
     ------------------------------------------------------------------
     纯展示模块，由 TimelineAxis.js 注入 DOM。所有颜色走 --arona-* 变量，
     明/暗随 html.dark 自动切换（与主题其余部分同源）。
     动画只用 transform / opacity，进视口由 JS 加 .is-in 触发；
     脚本没跑时 .arona-tl-item 的默认态是可见的（靠 HTML 里预置 is-in 兜底），
     不会出现「节点永远透明」。reduce-motion 由文件末尾全局 !important 压制。 */
  timeline: `
    /* 大事记横向时间轴 —— 完全复用 arona 设计 token，明暗自动跟随主题。
       主色走 --color-blue（浅蓝/深紫自动切），文字走 --font-color-grey，
       不写死任何颜色，确保与博客其余部分同色系。 */
    .arona-tl {
      --tl-accent: var(--color-blue);
      --tl-gold: var(--font-color-gold);
      --tl-shadow-rgb: var(--blue-shadow-color);
      --tl-text: var(--font-color-grey);
      --tl-muted: var(--font-color-grey);
      --tl-surface: var(--infobox-background-final);
      --tl-surface-init: var(--infobox-background-initial);
      --tl-border: var(--infobox-border-color);
      position: relative;
      margin: 4px 0 22px;
      border-radius: 16px;
      overflow: hidden;
      color: var(--tl-text);
      font-family: 'Resource Han Rounded CN', 'PingFang SC', 'Microsoft YaHei', sans-serif;
      background:
        radial-gradient(520px 160px at 12% -20%, rgba(var(--tl-shadow-rgb), 0.14), transparent 65%),
        var(--tl-surface);
      border: 1px solid var(--tl-border);
      box-shadow: var(--info-box-shadow);
      -webkit-backdrop-filter: var(--blur-val);
      backdrop-filter: var(--blur-val);
    }
    /* 折叠态：一行紧凑标题栏，点整条即可展开/收起 */
    .arona-tl-toggle {
      display: flex;
      align-items: center;
      gap: 12px;
      width: 100%;
      padding: 11px 16px;
      border: 0;
      background: transparent;
      color: inherit;
      font-family: inherit;
      text-align: left;
      cursor: pointer;
    }
    .arona-tl-toggle:focus-visible {
      outline: 2px solid var(--tl-accent);
      outline-offset: -2px;
      border-radius: 16px;
    }
    .arona-tl-title {
      font-size: 15px;
      font-weight: 800;
      letter-spacing: 3px;
      line-height: 1.3;
      white-space: nowrap;
      background: linear-gradient(90deg, var(--tl-accent), var(--tl-gold));
      -webkit-background-clip: text;
      background-clip: text;
      color: transparent;
    }
    .arona-tl-sub {
      font-size: 11px;
      letter-spacing: 0.3px;
      color: var(--tl-muted);
      opacity: 0.82;
      white-space: nowrap;
    }
    .arona-tl-arrow {
      margin-left: auto;
      font-size: 12px;
      color: var(--tl-accent);
      transition: transform var(--arona-dur-base) var(--arona-ease-inout);
    }
    .arona-tl.is-expanded .arona-tl-arrow { transform: rotate(180deg); }
    /* 展开容器：默认压成 0 高，展开给足够高（横向轴高度固定，不随条目数增长） */
    .arona-tl-body {
      max-height: 0;
      opacity: 0;
      overflow: hidden;
      transition: max-height var(--arona-dur-slow) var(--arona-ease-out),
                  opacity var(--arona-dur-fast) var(--arona-ease-inout);
    }
    .arona-tl.is-expanded .arona-tl-body { max-height: 360px; opacity: 1; }
    /* 横向轨道：节点从左到右，可横向滑动。每个节点固定高度，卡片沿中轴上下交错 */
    .arona-tl-track {
      position: relative;
      display: flex;
      gap: 0;
      overflow-x: auto;
      overflow-y: hidden;
      padding: 26px 16px 12px;
      min-height: 282px;
      box-sizing: border-box;
      scrollbar-width: thin;
      scrollbar-color: rgba(var(--tl-shadow-rgb), 0.3) transparent;
      scroll-snap-type: x proximity;
    }
    .arona-tl-track::-webkit-scrollbar { height: 6px; }
    .arona-tl-track::-webkit-scrollbar-thumb {
      background: rgba(var(--tl-shadow-rgb), 0.35);
      border-radius: 999px;
    }
    .arona-tl-group {
      display: flex;
      flex: 0 0 auto;
      position: relative;
    }
    .arona-tl-month {
      position: absolute;
      top: -17px;
      left: 16px;
      font-size: 10px;
      font-weight: 700;
      letter-spacing: 0.5px;
      color: var(--tl-accent);
      white-space: nowrap;
      z-index: 2;
    }
    .arona-tl-row { display: flex; }
    .arona-tl-node {
      position: relative;
      flex: 0 0 auto;
      width: 152px;
      height: 244px;
      scroll-snap-align: center;
      opacity: 0;
      transform: translateY(10px);
      transition: opacity var(--arona-dur-base) var(--arona-ease-out),
                  transform var(--arona-dur-base) var(--arona-ease-out);
    }
    .arona-tl-node.is-in { opacity: 1; transform: none; }
    /* 每个节点自带一段中轴线，相邻节点首尾相接拼成贯穿长轴（跨月份也连续） */
    .arona-tl-node::before {
      content: '';
      position: absolute;
      top: 50%;
      left: 0;
      right: 0;
      height: 2px;
      background: rgba(var(--tl-shadow-rgb), 0.3);
    }
    .arona-tl-card {
      position: absolute;
      left: 4px;
      right: 14px;
      display: flex;
      flex-direction: column;
      min-height: 96px;
      padding: 10px 12px;
      border-radius: 12px;
      background: rgba(var(--tl-shadow-rgb), 0.08);
      /* 玻璃卡片：折射 + 内高光描边，与全站 --glass 材质统一。
         底仍用 tl-shadow 半透明，字号小所以 blur 减半避免糊字。 */
      border: 1px solid var(--glass-border);
      box-shadow:
        0 5px 16px rgba(var(--tl-shadow-rgb), 0.12),
        inset 0 0 0 1px var(--glass-highlight);
      -webkit-backdrop-filter: blur(calc(var(--glass-blur) / 2)) saturate(var(--glass-saturate));
      backdrop-filter: blur(calc(var(--glass-blur) / 2)) saturate(var(--glass-saturate));
      box-sizing: border-box;
    }
    .arona-tl-node.is-above .arona-tl-card { bottom: calc(50% + 16px); }
    .arona-tl-node.is-below .arona-tl-card { top: calc(50% + 16px); }
    .arona-tl-date {
      display: block;
      flex: 0 0 auto;
      font-size: 11px;
      font-weight: 700;
      letter-spacing: 0.6px;
      color: var(--tl-accent);
    }
    .arona-tl-text {
      display: -webkit-box;
      -webkit-line-clamp: 3;
      -webkit-box-orient: vertical;
      overflow: hidden;
      margin-top: 5px;
      font-size: 12px;
      font-weight: 600;
      line-height: 1.45;
      color: var(--tl-text);
    }
    .arona-tl-jump {
      display: block;
      flex: 0 0 auto;
      margin-top: auto;
      padding-top: 5px;
      font-size: 10px;
      font-weight: 500;
      text-decoration: none;
      color: var(--tl-accent);
      opacity: 0.8;
      transition: opacity var(--arona-dur-fast) var(--arona-ease-inout);
    }
    .arona-tl-jump:hover { opacity: 1; }
    /* stem：从卡片垂直到中轴的短连接线；dot 落在中轴上 */
    .arona-tl-stem {
      position: absolute;
      left: 14px;
      width: 2px;
      height: 16px;
      background: rgba(var(--tl-shadow-rgb), 0.35);
    }
    .arona-tl-node.is-above .arona-tl-stem { top: calc(50% - 16px); }
    .arona-tl-node.is-below .arona-tl-stem { top: 50%; }
    .arona-tl-dot {
      position: absolute;
      top: 50%;
      left: 9px;
      width: 12px;
      height: 12px;
      transform: translateY(-50%);
      border-radius: 50%;
      background: var(--tl-accent);
      border: 2px solid var(--tl-surface);
      box-shadow: 0 0 0 3px rgba(var(--tl-shadow-rgb), 0.18), 0 0 10px rgba(var(--tl-shadow-rgb), 0.5);
      z-index: 1;
    }
    .arona-tl-end {
      padding: 4px 16px 10px;
      text-align: center;
      font-size: 10.5px;
      letter-spacing: 0.5px;
      color: var(--tl-muted);
      opacity: 0.82;
    }
    @media (max-width: 640px) {
      .arona-tl-toggle { padding: 10px 12px; gap: 8px; }
      .arona-tl-sub { font-size: 10px; }
      .arona-tl-node { width: 142px; }
    }
    @media (prefers-reduced-motion: reduce) {
      .arona-tl-node { transition: none; opacity: 1; transform: none; }
      .arona-tl-arrow, .arona-tl-body { transition: none; }
    }
  `
}

/* ====================================================================
   交互组件样式（2026-11-22）
   --------------------------------------------------------------------
   与 MOTION_CSS 一样按开关注入：关掉开关时规则完全不进页面。
   两个组件都只用 opacity / transform 做动画，遵守现有动效体系。
   ==================================================================== */
const UI_CSS = {
  palette: `
    .arona-header .nav-actions .command-trigger {
      display: flex; align-items: center; gap: 6px;
      min-width: 32px; height: 32px; padding: 0 8px;
      border: 1px solid rgba(var(--blue-shadow-color), .28);
      border-radius: 10px;
      background: rgba(var(--blue-shadow-color), .07);
      color: var(--font-color-grey);
      cursor: pointer;
      transition:
        background-color var(--arona-dur-fast) var(--arona-ease-inout),
        transform var(--arona-dur-fast) var(--arona-ease-out);
    }
    .arona-header .nav-actions .command-trigger:hover {
      background: rgba(var(--blue-shadow-color), .16);
      transform: translateY(-1px);
    }
    .arona-header .nav-actions .command-trigger kbd {
      font-family: inherit; font-size: 10px; line-height: 1;
      padding: 3px 4px; border-radius: 5px;
      background: rgba(var(--blue-shadow-color), .12);
    }
    @media (max-width: 768px) {
      .arona-header .nav-actions .command-trigger kbd { display: none; }
    }

    .arona-command-overlay {
      position: fixed; inset: 0; z-index: 260;
      display: flex; align-items: flex-start; justify-content: center;
      padding: 14vh 16px 16px;
      background: rgba(12, 22, 38, .32);
      /* 加深背景虚化，给玻璃面板一个真正可折射的底 */
      -webkit-backdrop-filter: blur(10px) saturate(1.2);
      backdrop-filter: blur(10px) saturate(1.2);
      animation: arona-cmd-fade var(--arona-dur-fast) var(--arona-ease-out);
    }
    @keyframes arona-cmd-fade {
      from { opacity: 0; }
      to   { opacity: 1; }
    }
    .arona-command-panel {
      display: flex; flex-direction: column;
      width: min(620px, calc(100vw - 32px));
      max-height: min(560px, 72vh);
      overflow: hidden;
      position: relative;
      /* Liquid Glass 命令面板：这是全站最高频的弹层，玻璃化收益最大。
         tint 半透明 + 背景折射 + 折射描边 + 顶部内高光，四件套齐活。 */
      border-radius: 24px;
      border: 1px solid var(--glass-border);
      /* 虹彩薄膜叠在 tint 上：多色斜向渐变，模拟棱镜在玻璃表面的反光 */
      background: var(--glass-iridescent), var(--glass-tint-strong);
      -webkit-backdrop-filter: blur(var(--glass-blur)) saturate(var(--glass-saturate));
      backdrop-filter: blur(var(--glass-blur)) saturate(var(--glass-saturate));
      box-shadow:
        var(--glass-prism),
        inset 0 1px 0 var(--glass-highlight),
        inset 0 -1px 0 rgba(255, 255, 255, .12),
        0 20px 60px var(--glass-shadow);
      animation: arona-cmd-in var(--arona-dur-base) var(--arona-ease-out);
    }
    /* 打开时一道镜面反光扫过——iOS 玻璃「 refractive sheen」的 Web 近似 */
    .arona-command-panel::before {
      content: ''; position: absolute; inset: 0;
      border-radius: inherit; pointer-events: none; z-index: 0;
      background: linear-gradient(115deg, transparent 28%, var(--glass-sheen) 46%, transparent 64%);
      animation: arona-liquid-sweep .9s var(--arona-ease-out) .1s both;
    }
    .arona-command-panel > * { position: relative; z-index: 1; }
    @keyframes arona-cmd-in {
      from { opacity: 0; transform: translateY(-10px) scale(.985); }
      to   { opacity: 1; transform: none; }
    }
    .arona-command-search {
      display: flex; align-items: center; gap: 10px;
      padding: 14px 16px;
      border-bottom: 1px solid rgba(var(--blue-shadow-color), .16);
    }
    .arona-command-search > i { color: var(--color-blue); font-size: 15px; }
    .arona-command-search input {
      flex: 1; min-width: 0; border: 0; outline: 0;
      background: transparent;
      color: var(--font-color-grey);
      font-family: inherit; font-size: 15px;
    }
    .arona-command-search input::placeholder { opacity: .55; }
    .arona-command-search kbd,
    .arona-command-foot kbd {
      font-family: inherit; font-size: 11px; line-height: 1;
      padding: 3px 6px; border-radius: 6px;
      background: rgba(var(--blue-shadow-color), .12);
      color: var(--font-color-grey);
    }
    .arona-command-results {
      flex: 1; min-height: 0; overflow-y: auto;
      padding: 8px;
    }
    .arona-command-empty {
      padding: 28px 12px; text-align: center;
      color: var(--font-color-grey); opacity: .6; font-size: 14px;
    }
    .arona-command-item {
      display: flex; align-items: center; gap: 10px;
      width: 100%; padding: 10px 12px;
      border: 0; border-radius: 11px;
      background: transparent;
      color: var(--font-color-grey);
      font-family: inherit; font-size: 14px; text-align: left;
      cursor: pointer;
      animation: arona-cmd-item var(--arona-dur-fast) var(--arona-ease-out) backwards;
      transition:
        background-color var(--arona-dur-fast) var(--arona-ease-inout),
        box-shadow var(--arona-dur-base) var(--arona-ease-out),
        transform var(--arona-dur-base) var(--arona-ease-out);
    }
    @keyframes arona-cmd-item {
      from { opacity: 0; transform: translateY(5px); }
      to   { opacity: 1; transform: none; }
    }
    .arona-command-item.is-active,
    .arona-command-item:hover {
      /* 每一条结果是独立可交互的玻璃胶囊：内阴影描边不占布局，
         backdrop-filter 让选中态有真实折射，而不是一层纯色。 */
      background: var(--glass-tint);
      box-shadow:
        inset 0 0 0 1px var(--glass-border),
        inset 0 1px 0 var(--glass-highlight),
        0 4px 14px var(--glass-shadow);
      -webkit-backdrop-filter: blur(10px) saturate(1.4);
      backdrop-filter: blur(10px) saturate(1.4);
      transform: translateY(-1px);
    }
    .arona-command-item .cmd-icon {
      width: 18px; text-align: center; color: var(--color-blue); font-size: 13px;
    }
    .arona-command-item .cmd-title {
      flex: 1; min-width: 0; overflow: hidden;
      white-space: nowrap; text-overflow: ellipsis;
    }
    .arona-command-item .cmd-hint {
      font-size: 12px; opacity: .5; white-space: nowrap;
    }
    .arona-command-item .cmd-arrow {
      font-size: 11px; opacity: 0;
      transform: translateX(-4px);
      transition:
        opacity var(--arona-dur-fast) var(--arona-ease-out),
        transform var(--arona-dur-fast) var(--arona-ease-out);
    }
    .arona-command-item.is-active .cmd-arrow { opacity: .75; transform: none; }
    .arona-command-foot {
      display: flex; align-items: center; gap: 14px;
      padding: 9px 16px;
      border-top: 1px solid rgba(var(--blue-shadow-color), .16);
      font-size: 11px; color: var(--font-color-grey); opacity: .72;
    }
    .arona-command-foot .cmd-count { margin-left: auto; }
    @media (prefers-reduced-motion: reduce) {
      .arona-command-panel::before { animation: none; }
      .arona-command-item.is-active,
      .arona-command-item:hover { transform: none; }
    }
  `,

  /* 骨架覆盖层：不碰 img 自身属性，避免与阅读流 scale / 进场 opacity 冲突 */
  shimmer: `
    .arona-shimmer-host { position: relative; }
    .arona-shimmer-host::before,
    .arona-shimmer-host::after {
      content: ''; position: absolute; inset: 0;
      pointer-events: none; z-index: 2;
      transition: opacity var(--arona-dur-base) var(--arona-ease-out);
    }
    .arona-shimmer-host::before {
      background: rgba(180, 198, 220, .26);
    }
    .arona-shimmer-host::after {
      background: linear-gradient(
        100deg,
        transparent 25%,
        rgba(255, 255, 255, .42) 50%,
        transparent 75%
      );
      transform: translateX(-100%);
      animation: arona-shimmer-sweep 1.5s linear infinite;
    }
    html.dark .arona-shimmer-host::before { background: rgba(150, 170, 210, .16); }
    html.dark .arona-shimmer-host::after {
      background: linear-gradient(
        100deg,
        transparent 25%,
        rgba(255, 255, 255, .16) 50%,
        transparent 75%
      );
    }
    @keyframes arona-shimmer-sweep {
      from { transform: translateX(-100%); }
      to   { transform: translateX(100%); }
    }
    .arona-shimmer-host.is-loaded::before,
    .arona-shimmer-host.is-loaded::after {
      opacity: 0;
      animation: none;
    }
  `
}

export { Style }

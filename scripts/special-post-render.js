// 单篇文章 / 特殊页面渲染插件（special_post）
//
// 设计参考（同类方案调研）：
// 1. hexo-filter-tikzjax / hexo-math：_config.yml 配置全局选项，文章 front-matter 按篇开启或覆盖。
// 2. post-specific-style（hexo-theme-amorfati）：front-matter 中用 `style: |` 直接书写当前文章专属 CSS。
// 3. Hexo 官方 Injector：向页面 <head> 注入 <style> / <link>。这里改用 after_render:html 过滤器注入，
//    不依赖主题模板是否调用注入器标签，并能在页面容器上写入作用域属性实现 CSS 隔离。
//
// 文章 front-matter 用法（推荐）：
//   special_post: neon-cyber          # 使用内置或 _config.yml 中定义的预设名
//   special_post: true                # 使用 default_preset 指定的默认预设
//   special_post: false               # 显式关闭（优先级最高）
//   special_css: |                    # 可选：追加当前文章专属 CSS（也可单独使用 special_css）
//     .article-content blockquote { border-radius: 16px; }
//
// 进阶写法（预设 + 外部样式表 + 本文内联样式）：
//   special_post:
//     preset: ink-wash
//     css_files:
//       - /css/special/my-extra.css
//     css: |
//       .article-title-regular { letter-spacing: 0.2em; }

'use strict';

// 作用域选择器：标记在 <main id="swup"> 上，Swup 切换页面替换容器时属性自动消失，不会污染其他页面
const SCOPE_SELECTOR = '[data-special-post]';
const SCOPE_ATTR = 'data-special-post';

// 内置预设，可在站点 _config.yml 的 special_post.presets 中覆盖或新增
const BUILTIN_PRESETS = {
  'diary-paper': {
    description: '复古手账纸张风：米色纸纹、衬线标题、首字下沉、便利贴引用',
    css: `
body {
  background-color: #f3ede2;
  background-image: radial-gradient(rgba(120, 95, 60, 0.08) 1px, transparent 1px);
  background-size: 18px 18px;
}
.article-content-container {
  --background-color: #fbf7ef;
  --background-color-transparent: rgba(251, 247, 239, 0.9);
  --first-text-color: #2f2a24;
  --second-text-color: #4a4238;
  --default-text-color: #4a4238;
  --primary-color: #b45309;
  --link-color: #b45309;
  --border-color: rgba(120, 95, 60, 0.22);
  background-color: #fbf7ef;
  color: #3f372e;
  border: 1px solid rgba(120, 95, 60, 0.18);
  border-radius: 6px;
  box-shadow: 0 18px 45px -20px rgba(92, 64, 35, 0.45);
  margin-top: 1.5rem;
  padding-bottom: 1rem;
}
.article-title-regular {
  font-family: "Noto Serif SC", "Songti SC", "STSong", serif;
  color: #3b2f25 !important;
  letter-spacing: 0.06em;
  position: relative;
}
.article-title-regular::after {
  content: "";
  display: block;
  width: 72px;
  height: 3px;
  margin-top: 14px;
  background: linear-gradient(90deg, #b45309, rgba(180, 83, 9, 0.1));
  border-radius: 2px;
}
.article-content {
  font-family: "Noto Serif SC", "Songti SC", "STSong", serif;
  line-height: 2;
  font-size: 17px;
}
.article-content > p:first-of-type::first-letter {
  float: left;
  font-size: 3.2em;
  line-height: 0.95;
  padding: 4px 10px 0 0;
  font-weight: 700;
  color: #b45309;
}
.article-content blockquote {
  background: #fff6cc;
  border: none;
  border-left: 4px solid #e6b800;
  border-radius: 2px 10px 10px 2px;
  box-shadow: 2px 4px 12px rgba(120, 95, 60, 0.14);
  transform: rotate(-0.6deg);
  margin: 1.8em 0;
  padding: 1em 1.4em;
}
.article-content hr {
  border: none;
  border-top: 2px dashed rgba(120, 95, 60, 0.3);
  margin: 2.5em 0;
}
`,
  },
  'neon-cyber': {
    description: '赛博霓虹风：深空背景、霓虹渐变标题、发光描边卡片与终端感代码块',
    css: `
body {
  background-color: #070b1a !important;
  background-image:
    radial-gradient(circle at 15% 15%, rgba(0, 229, 255, 0.16), transparent 40%),
    radial-gradient(circle at 85% 25%, rgba(236, 72, 153, 0.16), transparent 42%),
    linear-gradient(rgba(0, 229, 255, 0.04) 1px, transparent 1px),
    linear-gradient(90deg, rgba(0, 229, 255, 0.04) 1px, transparent 1px) !important;
  background-size: auto, auto, 36px 36px, 36px 36px !important;
}
.article-content-container {
  --first-text-color: #e2f1ff;
  --second-text-color: #d5e7ff;
  --default-text-color: #c8dcf5;
  --third-text-color: #8fb3d9;
  --primary-color: #00e5ff;
  --link-color: #22d3ee;
  --border-color: rgba(0, 229, 255, 0.25);
  background: rgba(10, 16, 36, 0.88);
  border: 1px solid rgba(0, 229, 255, 0.32);
  border-radius: 18px;
  box-shadow: 0 0 0 1px rgba(236, 72, 153, 0.12), 0 0 38px rgba(0, 229, 255, 0.14), inset 0 0 60px rgba(0, 229, 255, 0.03);
  backdrop-filter: blur(12px);
  margin-top: 1.5rem;
  padding-bottom: 1.5rem;
  color: #c8dcf5;
}
.article-title-regular,
.article-title-cover {
  font-family: "Orbitron", "JetBrains Mono", "PingFang SC", sans-serif;
  background: linear-gradient(92deg, #00e5ff 0%, #a78bfa 50%, #f472b6 100%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent !important;
  filter: drop-shadow(0 0 14px rgba(0, 229, 255, 0.35));
  letter-spacing: 0.04em;
}
.article-content h2 {
  color: #00e5ff !important;
  font-family: "JetBrains Mono", "SFMono-Regular", monospace;
  letter-spacing: 0.05em;
  text-shadow: 0 0 12px rgba(0, 229, 255, 0.45);
  border-bottom: 1px dashed rgba(0, 229, 255, 0.3);
  padding-bottom: 0.4em;
}
.article-content h2::before {
  content: "// ";
  color: #f472b6;
}
.article-content p,
.article-content li {
  color: #c8dcf5;
}
.article-content a {
  color: #22d3ee !important;
  text-shadow: 0 0 8px rgba(34, 211, 238, 0.45);
}
.article-content code {
  background: rgba(0, 229, 255, 0.1);
  color: #67e8f9;
}
.article-content pre code {
  background: transparent;
  color: inherit;
}
.post-copyright-info {
  background: rgba(12, 20, 44, 0.92);
  border: 1px solid rgba(0, 229, 255, 0.22);
  border-radius: 12px;
}
.post-copyright-info,
.post-copyright-info * {
  color: #a5c4e8 !important;
}
.article-content blockquote {
  background: linear-gradient(90deg, rgba(236, 72, 153, 0.14), rgba(0, 229, 255, 0.06));
  border-left: 4px solid #f472b6;
  border-radius: 0 12px 12px 0;
  box-shadow: -4px 0 22px rgba(236, 72, 153, 0.22);
  color: #f5d0fe;
}
.article-content pre,
.article-content .highlight {
  background: #050914 !important;
  border: 1px solid rgba(0, 229, 255, 0.28);
  border-radius: 12px;
  box-shadow: inset 0 0 24px rgba(0, 229, 255, 0.06);
}
`,
  },
  'ink-wash': {
    description: '水墨国风：宣纸底色、楷体字形、朱砂点缀与留白排版',
    css: `
body {
  background-color: #f2efe9 !important;
  background-image:
    radial-gradient(ellipse at 12% 8%, rgba(40, 40, 40, 0.06), transparent 36%),
    radial-gradient(ellipse at 88% 80%, rgba(40, 40, 40, 0.05), transparent 40%) !important;
}
.article-content-container {
  --first-text-color: #1f1e1c;
  --second-text-color: #2b2a28;
  --default-text-color: #33312e;
  --primary-color: #b91c1c;
  --link-color: #b91c1c;
  --border-color: rgba(31, 30, 28, 0.12);
  background: #f8f6f1;
  color: #2b2a28;
  border-top: 3px solid #2b2a28;
  border-bottom: 1px solid rgba(31, 30, 28, 0.16);
  border-radius: 2px;
  box-shadow: 0 24px 60px -32px rgba(30, 28, 25, 0.35);
  margin-top: 1.5rem;
  padding-bottom: 1.5rem;
}
.article-title-regular {
  font-family: "STKaiti", "KaiTi", "Kaiti SC", "Noto Serif SC", serif;
  color: #1f1e1c !important;
  text-align: left;
  letter-spacing: 0.14em;
  font-weight: 700;
}
.article-title-regular::before {
  content: "卷";
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 38px;
  height: 38px;
  margin-right: 14px;
  vertical-align: middle;
  font-size: 20px;
  letter-spacing: 0;
  color: #f8f6f1;
  background: #b91c1c;
  border-radius: 6px;
  box-shadow: inset 0 0 0 2px rgba(248, 246, 241, 0.6);
  transform: rotate(-4deg);
}
.article-content {
  font-family: "STKaiti", "KaiTi", "Kaiti SC", "Noto Serif SC", serif;
  font-size: 19px;
  line-height: 2.05;
  letter-spacing: 0.04em;
}
.article-content h2,
.article-content h3 {
  font-family: "STKaiti", "KaiTi", "Kaiti SC", serif;
  color: #1f1e1c !important;
  letter-spacing: 0.12em;
}
.article-content h2 {
  border-left: 5px solid #b91c1c;
  padding-left: 0.7em;
  background: linear-gradient(90deg, rgba(185, 28, 28, 0.06), transparent 70%);
}
.article-content blockquote {
  background: rgba(31, 30, 28, 0.035);
  border-left: 2px solid #1f1e1c;
  border-radius: 0;
  font-style: normal;
}
`,
  },
};

/**
 * 按逗号拆分选择器列表，忽略括号/方括号/引号内的逗号
 */
function splitSelectors(text) {
  const list = [];
  let buf = '';
  let paren = 0;
  let bracket = 0;
  let quote = null;

  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (quote) {
      buf += ch;
      if (ch === '\\') {
        buf += text[++i] || '';
      } else if (ch === quote) {
        quote = null;
      }
      continue;
    }
    if (ch === '"' || ch === "'") {
      quote = ch;
      buf += ch;
    } else if (ch === '(') {
      paren++;
      buf += ch;
    } else if (ch === ')') {
      paren = Math.max(0, paren - 1);
      buf += ch;
    } else if (ch === '[') {
      bracket++;
      buf += ch;
    } else if (ch === ']') {
      bracket = Math.max(0, bracket - 1);
      buf += ch;
    } else if (ch === ',' && paren === 0 && bracket === 0) {
      if (buf.trim()) list.push(buf.trim());
      buf = '';
    } else {
      buf += ch;
    }
  }
  if (buf.trim()) list.push(buf.trim());
  return list;
}

/**
 * 给单条选择器加上页面作用域；body/html/:root 用 :has() 限定到特殊页存在时生效
 */
function scopeSingleSelector(selector, scope) {
  const sel = selector.trim();
  if (!sel) return '';

  if (sel.includes('&')) {
    return sel.replace(/&/g, scope);
  }

  const rootMatch = sel.match(/^(:root|html|body)(?![\w-])/);
  if (rootMatch) {
    const tag = rootMatch[1];
    return `${tag}:has(${scope})${sel.slice(tag.length)}`;
  }

  if (sel === scope || sel.startsWith(`${scope} `) || sel.startsWith(`${scope}:`)) {
    return sel;
  }
  return `${scope} ${sel}`;
}

/**
 * 为 CSS 规则批量加作用域；@media / @supports 等条件规则递归处理，@keyframes / @font-face 原样保留
 */
function scopeCssRules(css, scope) {
  let output = '';
  let i = 0;
  const len = css.length;

  while (i < len) {
    // 查找下一个规则块的 '{'（跳过引号字符串）
    let braceIdx = -1;
    let quote = null;
    for (let k = i; k < len; k++) {
      const ch = css[k];
      if (quote) {
        if (ch === '\\') k++;
        else if (ch === quote) quote = null;
      } else if (ch === '"' || ch === "'") {
        quote = ch;
      } else if (ch === '{') {
        braceIdx = k;
        break;
      }
    }

    if (braceIdx === -1) {
      output += css.slice(i);
      break;
    }

    // 找到匹配的右花括号
    let depth = 1;
    let j = braceIdx + 1;
    quote = null;
    while (j < len && depth > 0) {
      const ch = css[j];
      if (quote) {
        if (ch === '\\') j++;
        else if (ch === quote) quote = null;
      } else if (ch === '"' || ch === "'") {
        quote = ch;
      } else if (ch === '{') {
        depth++;
      } else if (ch === '}') {
        depth--;
      }
      j++;
    }

    const header = css.slice(i, braceIdx).trim();
    const body = css.slice(braceIdx + 1, j - 1);

    if (header.startsWith('@')) {
      const atName = (header.match(/^@([\w-]+)/) || [])[1] || '';
      const conditionalRules = ['media', 'supports', 'layer', 'container', 'document'];
      if (conditionalRules.includes(atName)) {
        output += `${header} {${scopeCssRules(body, scope)}}`;
      } else {
        output += `${header} {${body}}`;
      }
    } else {
      const selectors = splitSelectors(header)
        .map((s) => scopeSingleSelector(s, scope))
        .filter(Boolean);
      if (selectors.length) {
        output += `${selectors.join(', ')} {${body}}`;
      }
    }

    i = j;
  }

  return output;
}

function scopeCss(css, scope) {
  const clean = String(css || '').replace(/\/\*[\s\S]*?\*\//g, '');
  return scopeCssRules(clean, scope);
}

function escapeAttr(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function toArray(value) {
  if (value == null || value === false) return [];
  return Array.isArray(value) ? value : [value];
}

/**
 * 解析当前页面的 special_post 配置，返回 null 表示未开启
 */
function resolvePageConfig(page, cfg) {
  const raw = page.special_post;
  const inlineCss = typeof page.special_css === 'string' ? page.special_css : '';

  // 显式 false 永远关闭；同时允许在 _config.yml 的 special_post.posts 里按 slug/文件名 指定文章
  if (raw === false) return null;

  const postsMap = cfg.posts && typeof cfg.posts === 'object' ? cfg.posts : {};
  const slugKey = page.slug || '';
  const sourceKey = page.source ? String(page.source).replace(/\.md$/i, '').split('/').pop() : '';
  const pathKey = page.path ? String(page.path).replace(/\/$/, '') : '';
  const mapped = postsMap[slugKey] ?? postsMap[sourceKey] ?? postsMap[pathKey];

  if (raw == null && !inlineCss && mapped == null) return null;

  const effective = raw != null ? raw : mapped;

  // 只有 special_css 而没有 special_post 时：仅应用本文 CSS（参考 post-specific-style 的 style 字段）
  if (effective == null && inlineCss) {
    return { presets: [], cssFiles: [], inlineCss };
  }

  const presets = [];
  const cssFiles = [];
  let extraCss = inlineCss;
  let presetInput = effective;

  if (presetInput === true) {
    presetInput = cfg.default_preset || null;
  }

  if (presetInput && typeof presetInput === 'object' && !Array.isArray(presetInput)) {
    const obj = presetInput;
    presetInput = obj.preset ?? obj.name ?? true;
    if (presetInput === true) presetInput = cfg.default_preset || null;

    cssFiles.push(...toArray(obj.css_file), ...toArray(obj.css_files));
    if (typeof obj.css === 'string') extraCss += `\n${obj.css}`;
    if (typeof obj.style === 'string') extraCss += `\n${obj.style}`;
  }

  for (const item of toArray(presetInput)) {
    if (typeof item === 'string' && item.trim()) {
      presets.push(item.trim());
    }
  }

  return { presets, cssFiles, inlineCss: extraCss };
}

function addScopeAttributeToHtml(html, markerValue) {
  const value = escapeAttr(markerValue || 'custom');

  // 优先挂在 #swup 容器上（Swup 换页时整个 <main id="swup"> 被替换，作用域自动清理）
  const mainRe = /<main\b[^>]*\bid=(["'])swup\1[^>]*>/i;
  if (mainRe.test(html)) {
    return html.replace(mainRe, (tag) => {
      if (tag.includes(SCOPE_ATTR + '=')) return tag;
      return tag.replace(/^<main/i, `<main ${SCOPE_ATTR}="${value}"`);
    });
  }

  // 兜底：非标准容器页面挂到 <body>
  return html.replace(/<body\b[^>]*>/i, (tag) => {
    if (tag.includes(SCOPE_ATTR + '=')) return tag;
    return tag.replace(/^<body/i, `<body ${SCOPE_ATTR}="${value}"`);
  });
}

// Hexo 自动加载 scripts/ 下的脚本插件，通过过滤器对标记了 special_post 的文章做特殊渲染
hexo.extend.filter.register('after_render:html', function (html, locals) {
  const cfg = hexo.config.special_post || {};
  if (cfg.enable === false) return html;

  const page = locals && locals.page;
  if (!page || typeof html !== 'string' || !html.includes('</head>')) return html;

  // 防止已处理过的 HTML 重复注入
  if (html.includes(SCOPE_ATTR + '=')) return html;

  const resolved = resolvePageConfig(page, cfg);
  if (!resolved) return html;

  const allPresets = Object.assign({}, BUILTIN_PRESETS, cfg.presets || {});
  const useScope = cfg.scope !== false;
  const cssChunks = [];
  const linkTags = [];
  const appliedPresets = [];

  for (const name of resolved.presets) {
    const preset = allPresets[name];
    if (!preset) {
      hexo.log.warn(`[special_post] 文章「${page.title || page.slug}」引用了不存在的预设：${name}`);
      continue;
    }

    if (typeof preset === 'string') {
      cssChunks.push(preset);
    } else {
      if (typeof preset.css === 'string') cssChunks.push(preset.css);
      for (const file of toArray(preset.file)) {
        if (file) linkTags.push(String(file));
      }
    }
    appliedPresets.push(name);
  }

  for (const file of resolved.cssFiles) {
    if (file) linkTags.push(String(file));
  }

  if (resolved.inlineCss && resolved.inlineCss.trim()) {
    cssChunks.push(resolved.inlineCss);
  }

  if (!cssChunks.length && !linkTags.length) return html;

  const markerValue = String(
    appliedPresets[0] || page.slug || page.title || 'custom'
  ).replace(/[^a-zA-Z0-9_-]/g, '-');

  const scopedCss = cssChunks
    .map((chunk) => (useScope ? scopeCss(chunk, SCOPE_SELECTOR) : chunk.replace(/\/\*[\s\S]*?\*\//g, '')))
    .filter((chunk) => chunk && chunk.trim())
    .join('\n');

  const urlFor = hexo.extend.helper.get('url_for').bind(hexo);
  const assetsHtml = linkTags
    .map((file) => `<link rel="stylesheet" href="${escapeAttr(urlFor(file))}">`)
    .join('');

  // 转义 </style 防止内联 CSS 提前闭合标签
  const styleHtml = scopedCss
    ? `<style data-special-post-style="${escapeAttr(appliedPresets.join('+') || 'inline')}">${scopedCss.replace(/<\/style/gi, '<\\/style')}</style>`
    : '';

  const resultHtml = addScopeAttributeToHtml(html, markerValue);
  return resultHtml.replace(/<\/head>/i, `${assetsHtml}${styleHtml}</head>`);
});

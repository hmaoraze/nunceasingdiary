---
title: 2026年度报告
date: 2026-12-26 12:45:00
categories:
  - 流年随笔
tags:
  - 年度报告
  - "2026"
  - 新年
  - 总结
description: "2026 年度报告：岁序更新，万象启新。回顾一年的足迹、收获与遗憾，写下对新一年的期待。"
# 风格：新年 × 现代化简约（纯 special_css 模式，详细用法见项目根目录 funcss.md）
special_css: |
  /* ===== 全局页面底色：暖白宣纸感 + 顶部一抹新年朱红暖光 ===== */
  body {
    background-color: #f6f4ef !important;
    background-image:
      radial-gradient(ellipse at 50% 0%, rgba(217, 72, 59, 0.09), transparent 52%),
      radial-gradient(circle at 85% 20%, rgba(200, 164, 110, 0.08), transparent 32%) !important;
  }

  /* ===== 主内容容器：现代简约白色大圆角卡片 + 柔和弥散阴影 ===== */
  .article-content-container {
    --background-color: #ffffff;
    --first-text-color: #1f2328;
    --second-text-color: #2c3138;
    --default-text-color: #3d424b;
    --third-text-color: #7a8089;
    --primary-color: #d9483b;
    --link-color: #c93b30;
    --border-color: #efeae2;
    background: #ffffff;
    color: #3d424b;
    border: 1px solid #eee9e0;
    border-radius: 24px;
    box-shadow: 0 24px 64px -28px rgba(96, 56, 36, 0.16);
    margin-top: 2rem;
    padding-bottom: 2rem;
  }

  /* ===== 标题与元信息：干净利落的现代排版 + 朱红渐变点缀条 ===== */
  .article-title-regular {
    font-family: -apple-system, BlinkMacSystemFont, "PingFang SC", "Noto Sans SC", "Microsoft YaHei", sans-serif;
    font-size: 2.6rem !important;
    font-weight: 800 !important;
    letter-spacing: -0.01em;
    color: #1f2328 !important;
    padding-top: 2.2rem !important;
  }
  .article-title-regular::after {
    content: "";
    display: block;
    width: 84px;
    height: 5px;
    margin-top: 16px;
    border-radius: 999px;
    background: linear-gradient(90deg, #d9483b 0%, #e8836b 65%, #d8b787 100%);
  }
  .article-header .name {
    color: #2c3138 !important;
  }

  /* ===== 正文基础排版：高可读性、舒适留白 ===== */
  .article-content {
    font-family: -apple-system, BlinkMacSystemFont, "PingFang SC", "Noto Sans SC", "Microsoft YaHei", sans-serif;
    font-size: 16.5px;
    line-height: 1.95;
    color: #3d424b !important;
    letter-spacing: 0.01em;
    padding: 0.5rem 2.5rem 1.5rem !important;
  }
  .article-content p,
  .article-content li {
    color: #3d424b;
  }
  .article-content strong {
    color: #1f2328;
    font-weight: 700;
  }

  /* ===== 章节大标题：现代杂志感的朱红竖签 + 极细分隔线 ===== */
  .article-content h2 {
    font-size: 1.5em;
    font-weight: 750;
    letter-spacing: 0.02em;
    color: #1f2328 !important;
    margin-top: 2.6em;
    margin-bottom: 1em;
    padding-bottom: 0.55em;
    border-bottom: 1px solid #efeae2;
    border-left: none;
  }
  .article-content h2::before {
    content: "";
    display: inline-block;
    width: 6px;
    height: 1.05em;
    margin-right: 12px;
    vertical-align: -0.16em;
    border-radius: 4px;
    background: linear-gradient(180deg, #e05244, #c93b30);
  }
  .article-content h3 {
    font-size: 1.15em;
    font-weight: 700;
    color: #23272e !important;
    margin-top: 1.8em;
  }

  /* ===== 链接、代码、表格、分割线 ===== */
  .article-content a {
    color: #c93b30 !important;
    text-decoration: none;
    border-bottom: 1px solid rgba(201, 59, 48, 0.3);
    transition: border-color 0.2s ease, color 0.2s ease;
  }
  .article-content a:hover {
    color: #d9483b !important;
    border-bottom-color: #d9483b;
  }
  .article-content blockquote {
    background: linear-gradient(135deg, #fdf4f1 0%, #fffaf5 100%);
    border: 1px solid rgba(217, 72, 59, 0.12);
    border-left: 4px solid #d9483b;
    border-radius: 14px;
    padding: 1.2em 1.5em;
    margin: 1.8em 0;
    color: #4a3f3b;
    box-shadow: none;
  }
  .article-content blockquote p {
    color: #4a3f3b;
    margin: 0.3em 0;
  }
  .article-content hr {
    border: none;
    height: 1px;
    margin: 2.8em auto;
    background: linear-gradient(90deg, transparent, #e8e2d8 25%, #e8e2d8 75%, transparent);
  }
  .article-content code {
    background: #f6f2ec;
    color: #b83228;
    border-radius: 6px;
    padding: 0.15em 0.45em;
    font-size: 0.88em;
  }
  .article-content pre code {
    background: transparent;
    color: inherit;
    padding: 0;
  }
  .article-content table {
    border-collapse: separate !important;
    border-spacing: 0 !important;
    width: 100%;
    overflow: hidden;
    border: 1px solid #efeae2;
    border-radius: 14px;
    margin: 1.6em 0;
    font-size: 0.95em;
  }
  .article-content table thead th {
    background: #faf6f0;
    color: #23272e;
    font-weight: 700;
    border-bottom: 1px solid #efeae2;
    padding: 0.85em 1em;
  }
  .article-content table tbody td {
    background: #ffffff;
    border-bottom: 1px solid #f4f0e9;
    padding: 0.8em 1em;
  }
  .article-content table tbody tr:last-child td {
    border-bottom: none;
  }

  /* ===== 自定义模块 1：新年首屏 Banner ===== */
  .ny-hero {
    position: relative;
    overflow: hidden;
    margin: 0.5em 0 1.8em;
    padding: 2.6rem 2.4rem 2.3rem;
    border-radius: 20px;
    background:
      radial-gradient(circle at 88% 18%, rgba(255, 220, 165, 0.32), transparent 34%),
      linear-gradient(135deg, #d9483b 0%, #c1342a 58%, #a82822 100%);
    color: #fffaf5;
    box-shadow: 0 18px 38px -18px rgba(201, 52, 42, 0.48);
  }
  .ny-hero-badge {
    display: inline-block;
    padding: 0.28rem 0.85rem;
    font-size: 12px;
    font-weight: 600;
    letter-spacing: 0.14em;
    color: #ffe8c8;
    border: 1px solid rgba(255, 226, 190, 0.45);
    border-radius: 999px;
    background: rgba(255, 255, 255, 0.1);
  }
  .ny-hero-title {
    margin: 0.9rem 0 0.6rem !important;
    font-size: 2.2rem !important;
    line-height: 1.3 !important;
    font-weight: 800 !important;
    letter-spacing: 0.08em !important;
    color: #ffffff !important;
  }
  .ny-hero-sub {
    margin: 0 !important;
    font-size: 1rem;
    letter-spacing: 0.05em;
    color: rgba(255, 248, 240, 0.92) !important;
  }

  /* ===== 自定义模块 2：年度数据卡片 ===== */
  .ny-stats {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 14px;
    margin: 1.6em 0;
  }
  .ny-stat-card {
    padding: 1.3rem 1rem;
    text-align: center;
    background: #fcfaf7;
    border: 1px solid #efeae2;
    border-radius: 16px;
    transition: transform 0.2s ease, box-shadow 0.2s ease;
  }
  .ny-stat-card:hover {
    transform: translateY(-3px);
    box-shadow: 0 12px 24px -16px rgba(180, 60, 45, 0.3);
  }
  .ny-stat-num {
    font-size: 2rem;
    font-weight: 800;
    line-height: 1.2;
    color: #d9483b;
    font-variant-numeric: tabular-nums;
  }
  .ny-stat-label {
    margin-top: 0.45rem;
    font-size: 0.86rem;
    color: #7a8089 !important;
  }

  /* ===== 自定义模块 3：关键词标签胶囊 ===== */
  .ny-tags {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    margin: 1.2em 0 1.6em;
  }
  .ny-tag {
    display: inline-block;
    padding: 0.38rem 1rem;
    font-size: 0.92rem;
    font-weight: 600;
    color: #c93b30 !important;
    background: #fdf0ec;
    border: 1px solid rgba(217, 72, 59, 0.16);
    border-radius: 999px;
  }
  .ny-tag.gold {
    color: #9a6b22 !important;
    background: #fbf5e8;
    border-color: rgba(200, 164, 110, 0.3);
  }

  /* ===== 自定义模块 4：年度时间轴 ===== */
  .ny-timeline {
    position: relative;
    margin: 1.6em 0 1.6em 0.4em;
    padding-left: 1.8rem;
    border-left: 2px solid #f1dfd8;
  }
  .ny-timeline-item {
    position: relative;
    margin-bottom: 1.25rem;
    padding: 0.95rem 1.25rem;
    background: #fcfaf7;
    border: 1px solid #f0ebe3;
    border-radius: 14px;
  }
  .ny-timeline-item:last-child {
    margin-bottom: 0;
  }
  .ny-timeline-item::before {
    content: "";
    position: absolute;
    left: calc(-1.8rem - 7px);
    top: 1.35rem;
    width: 12px;
    height: 12px;
    border-radius: 50%;
    background: #d9483b;
    box-shadow: 0 0 0 4px #ffffff;
  }
  .ny-time {
    display: inline-block;
    font-size: 0.8rem;
    font-weight: 700;
    letter-spacing: 0.06em;
    color: #d9483b !important;
    margin-bottom: 0.25rem;
  }
  .ny-timeline-item p {
    margin: 0 !important;
    color: #3d424b !important;
  }

  /* ===== 自定义模块 5：双栏复盘卡片 & 新年目标网格 ===== */
  .ny-two-col {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 16px;
    margin: 1.5em 0;
  }
  .ny-panel {
    padding: 1.4rem 1.5rem;
    border-radius: 18px;
    background: #fcfaf7;
    border: 1px solid #efeae2;
  }
  .ny-panel.red {
    background: linear-gradient(160deg, #fff5f2, #fffdfb);
    border-color: rgba(217, 72, 59, 0.18);
  }
  .ny-panel h4 {
    margin: 0 0 0.7rem !important;
    font-size: 1.05rem !important;
    font-weight: 700 !important;
    color: #1f2328 !important;
  }
  .ny-panel ul {
    margin: 0.3em 0 0 !important;
    padding-left: 1.2em !important;
  }
  .ny-panel li {
    margin: 0.35em 0;
  }
  .ny-goals {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 14px;
    margin: 1.5em 0;
  }
  .ny-goal {
    padding: 1.25rem 1.2rem;
    background: #ffffff;
    border: 1px solid #efeae2;
    border-top: 3px solid #d9483b;
    border-radius: 14px;
  }
  .ny-goal-num {
    font-size: 0.78rem;
    font-weight: 800;
    letter-spacing: 0.1em;
    color: #c8a46e !important;
  }
  .ny-goal-title {
    margin: 0.35rem 0 0.45rem !important;
    font-size: 1.02rem !important;
    font-weight: 700 !important;
    color: #1f2328 !important;
  }
  .ny-goal p:last-child {
    margin: 0 !important;
    font-size: 0.88rem;
    line-height: 1.7;
    color: #6f7680 !important;
  }

  /* ===== 移动端响应式适配 ===== */
  @media (max-width: 900px) {
    .article-content { padding: 0.5rem 1.2rem 1rem !important; }
    .article-title-regular { font-size: 2rem !important; }
    .ny-stats { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    .ny-goals { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  }
  @media (max-width: 560px) {
    .ny-hero { padding: 1.9rem 1.4rem; }
    .ny-hero-title { font-size: 1.65rem !important; }
    .ny-two-col, .ny-goals { grid-template-columns: 1fr; }
  }
---

<!-- 首屏新年 Banner：可直接修改文案 -->
<div class="ny-hero">
  <span class="ny-hero-badge">2026 ANNUAL REPORT</span>
  <div class="ny-hero-title">岁序更新，万象启新</div>
  <p class="ny-hero-sub">2026.01 — 2026.12 · 关于成长、热爱与日常的一份年度切片</p>
</div>

> 岁末将至，敬颂冬绥。这一年里走过的弯路、抵达的瞬间、安静读过的书与认真爱过的生活，都值得被好好记下。

<!-- 填写提示：开篇写一段你对 2026 年整体感受的卷首语 -->
回看这一年，如果说要用一个状态来形容，大概就是**在缓慢中积攒力量，在寻常里确认方向**。没有惊天动地的转折，但许多微小的坚持，已经悄悄长成了身体的一部分。

---

## 年度关键词

<!-- 把下方胶囊标签换成属于你的年度关键词 -->
<div class="ny-tags">
  <span class="ny-tag">关键词一 · 沉淀</span>
  <span class="ny-tag">关键词二 · 破圈</span>
  <span class="ny-tag">关键词三 · 自洽</span>
  <span class="ny-tag gold">2026 限定</span>
</div>

<!-- 分别展开解释这三个关键词 -->
- **沉淀**：……（写下今年最重要的积累，比如一项技能、一个习惯）
- **破圈**：……（写下今年尝试的新事物或走出舒适区的瞬间）
- **自洽**：……（写下心态上的变化，如何与自己和解）

## 年度数据一览

<!-- 将下方卡片中的 00 替换为真实数据 -->
<div class="ny-stats">
  <div class="ny-stat-card">
    <div class="ny-stat-num">00</div>
    <div class="ny-stat-label">读完的书（本）</div>
  </div>
  <div class="ny-stat-card">
    <div class="ny-stat-num">00</div>
    <div class="ny-stat-label">写下的文章（篇）</div>
  </div>
  <div class="ny-stat-card">
    <div class="ny-stat-num">00</div>
    <div class="ny-stat-label">运动里程（km）</div>
  </div>
  <div class="ny-stat-card">
    <div class="ny-stat-num">00</div>
    <div class="ny-stat-label">抵达的城市（座）</div>
  </div>
</div>

也可以在这一节放一张更细的分类盘点表：

| 维度 | 年初目标 | 年度实际完成 | 完成度 / 备注 |
| --- | --- | --- | --- |
| 学习成长 | 待填写 | 待填写 | — |
| 博客与创作 | 待填写 | 待填写 | — |
| 工作 / 学业 | 待填写 | 待填写 | — |
| 健康与生活 | 待填写 | 待填写 | — |

## 四季回顾

### 春 · 萌发（1 月 — 3 月）
<!-- 写年初的计划、立下的 Flag 和开春的小确幸 -->
（在这里写下年初的计划、立下的目标，以及开春时的小确幸。）

### 夏 · 生长（4 月 — 6 月）
<!-- 写盛夏的投入、忙碌或一次难忘的出行 -->
（在这里写下春夏之交的投入与忙碌，或一次难忘的出行。）

### 秋 · 收获（7 月 — 9 月）
<!-- 写秋天收获的果实、阶段性的成果 -->
（在这里写下夏秋季节收获的成果、突破或阶段性的惊喜。）

### 冬 · 沉潜（10 月 — 12 月）
<!-- 写年末的沉淀、复盘与回归日常 -->
（在这里写年末的沉淀、复盘与回归日常的感受。）

## 年度高光时刻

<!-- 按时间顺序补充 4～6 个今年最闪光的片段 -->
<div class="ny-timeline">
  <div class="ny-timeline-item">
    <span class="ny-time">01 月 · 启程</span>
    <p>这里写一月的里程碑事件，比如一次出发、一个新项目启动。</p>
  </div>
  <div class="ny-timeline-item">
    <span class="ny-time">05 月 · 突破</span>
    <p>这里写五月的难忘瞬间，比如完成了一直想挑战的事。</p>
  </div>
  <div class="ny-timeline-item">
    <span class="ny-time">08 月 · 热爱</span>
    <p>这里写八月的高光时刻，比如一场演出、一次相聚或旅行。</p>
  </div>
  <div class="ny-timeline-item">
    <span class="ny-time">12 月 · 抵达</span>
    <p>这里写年末的收尾与惊喜，为 2026 画上句点。</p>
  </div>
</div>

## 复盘：收获与遗憾

<div class="ny-two-col">
  <div class="ny-panel red">
    <h4>这一年最值得的收获</h4>
    <ul>
      <li>收获一：……</li>
      <li>收获二：……</li>
      <li>收获三：……</li>
    </ul>
  </div>
  <div class="ny-panel">
    <h4>留给明年的小遗憾</h4>
    <ul>
      <li>遗憾一：……（以及明年怎么补上）</li>
      <li>遗憾二：……</li>
      <li>遗憾三：……</li>
    </ul>
  </div>
</div>

---

## 2027 新年愿望清单

新的一年，不求事事圆满，但愿步步笃定。把想做的事拆成看得见的小目标：

<div class="ny-goals">
  <div class="ny-goal">
    <div class="ny-goal-num">01</div>
    <div class="ny-goal-title">身体健康</div>
    <p>规律作息，保持每周运动，少熬夜。</p>
  </div>
  <div class="ny-goal">
    <div class="ny-goal-num">02</div>
    <div class="ny-goal-title">持续创作</div>
    <p>认真写好每一篇博客，记录真实的思考。</p>
  </div>
  <div class="ny-goal">
    <div class="ny-goal-num">03</div>
    <div class="ny-goal-title">技能进阶</div>
    <p>深入打磨一项核心技能，完成代表作。</p>
  </div>
  <div class="ny-goal">
    <div class="ny-goal-num">04</div>
    <div class="ny-goal-title">读万卷书</div>
    <p>少刷碎片信息，多读几本值得反复读的书。</p>
  </div>
  <div class="ny-goal">
    <div class="ny-goal-num">05</div>
    <div class="ny-goal-title">去看世界</div>
    <p>安排至少一次期待已久的旅行。</p>
  </div>
  <div class="ny-goal">
    <div class="ny-goal-num">06</div>
    <div class="ny-goal-title">珍惜身边人</div>
    <p>多陪伴家人朋友，认真吃饭、好好说话。</p>
  </div>
</div>

> 祝我们新的一年：多喜乐，长安宁，所行皆坦途。

<div style="text-align:center; color:#9a8f86; font-size:0.9rem; letter-spacing:0.08em; margin-top:2rem;">
  2026.12 · 写于岁末，期待 2027
</div>

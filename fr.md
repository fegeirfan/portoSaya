<!DOCTYPE html>
<html lang="id">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Portfolio — Fullstack Developer</title>
<link href="https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=DM+Mono:ital,wght@0,300;0,400;1,300&display=swap" rel="stylesheet">
<style>
  :root {
    --bg: #0a0a0a;
    --surface: #111111;
    --surface2: #1a1a1a;
    --border: #222222;
    --text: #f0ede8;
    --text-muted: #666;
    --text-dim: #3a3a3a;
    --accent: #e8ff47;
    --accent2: #ff6b35;
    --accent3: #00d4ff;
    --glow: rgba(232, 255, 71, 0.15);
  }

  * { margin: 0; padding: 0; box-sizing: border-box; }

  html { scroll-behavior: smooth; }

  body {
    background: var(--bg);
    color: var(--text);
    font-family: 'DM Mono', monospace;
    overflow-x: hidden;
    cursor: none;
  }

  /* Custom cursor */
  .cursor {
    position: fixed;
    width: 8px; height: 8px;
    background: var(--accent);
    border-radius: 50%;
    pointer-events: none;
    z-index: 9999;
    transition: transform 0.1s ease;
    transform: translate(-50%, -50%);
  }
  .cursor-ring {
    position: fixed;
    width: 36px; height: 36px;
    border: 1px solid rgba(232,255,71,0.4);
    border-radius: 50%;
    pointer-events: none;
    z-index: 9998;
    transition: transform 0.15s ease, width 0.2s, height 0.2s;
    transform: translate(-50%, -50%);
  }
  body:hover .cursor { opacity: 1; }

  /* Grid noise texture */
  body::before {
    content: '';
    position: fixed; inset: 0;
    background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.04'/%3E%3C/svg%3E");
    pointer-events: none;
    z-index: 0;
    opacity: 0.4;
  }

  /* Nav */
  nav {
    position: fixed; top: 0; left: 0; right: 0;
    z-index: 100;
    padding: 24px 60px;
    display: flex; justify-content: space-between; align-items: center;
    border-bottom: 1px solid transparent;
    transition: all 0.3s ease;
    background: transparent;
  }
  nav.scrolled {
    background: rgba(10,10,10,0.9);
    backdrop-filter: blur(20px);
    border-bottom-color: var(--border);
  }
  .nav-logo {
    font-family: 'Syne', sans-serif;
    font-weight: 800;
    font-size: 18px;
    color: var(--text);
    text-decoration: none;
    letter-spacing: -0.5px;
  }
  .nav-logo span { color: var(--accent); }
  .nav-links {
    display: flex; gap: 40px; list-style: none;
  }
  .nav-links a {
    color: var(--text-muted);
    text-decoration: none;
    font-size: 12px;
    letter-spacing: 1px;
    text-transform: uppercase;
    transition: color 0.2s;
  }
  .nav-links a:hover { color: var(--accent); }

  /* Hero */
  .hero {
    min-height: 100vh;
    display: flex; align-items: center;
    padding: 120px 60px 60px;
    position: relative;
    overflow: hidden;
  }

  .hero-grid-lines {
    position: absolute; inset: 0;
    background-image:
      linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px),
      linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px);
    background-size: 80px 80px;
    pointer-events: none;
  }

  .hero-glow {
    position: absolute;
    width: 600px; height: 600px;
    background: radial-gradient(circle, rgba(232,255,71,0.06) 0%, transparent 70%);
    top: 50%; left: 50%;
    transform: translate(-50%, -50%);
    pointer-events: none;
    animation: pulse 4s ease-in-out infinite;
  }

  @keyframes pulse {
    0%, 100% { transform: translate(-50%, -50%) scale(1); opacity: 1; }
    50% { transform: translate(-50%, -50%) scale(1.1); opacity: 0.7; }
  }

  .hero-content { position: relative; z-index: 1; max-width: 900px; }

  .hero-badge {
    display: inline-flex; align-items: center; gap: 8px;
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 100px;
    padding: 8px 16px;
    font-size: 11px;
    letter-spacing: 1.5px;
    text-transform: uppercase;
    color: var(--text-muted);
    margin-bottom: 40px;
    animation: fadeUp 0.6s ease both;
  }
  .hero-badge .dot {
    width: 6px; height: 6px;
    background: var(--accent);
    border-radius: 50%;
    animation: blink 1.5s ease-in-out infinite;
  }
  @keyframes blink {
    0%, 100% { opacity: 1; }
    50% { opacity: 0; }
  }

  .hero-name {
    font-family: 'Syne', sans-serif;
    font-weight: 800;
    font-size: clamp(56px, 8vw, 110px);
    line-height: 0.9;
    letter-spacing: -4px;
    margin-bottom: 32px;
    animation: fadeUp 0.6s 0.1s ease both;
  }
  .hero-name .line2 {
    display: block;
    color: transparent;
    -webkit-text-stroke: 1px rgba(240,237,232,0.25);
  }
  .hero-name .accent-word { color: var(--accent); }

  .hero-desc {
    font-size: 14px;
    line-height: 1.8;
    color: var(--text-muted);
    max-width: 480px;
    margin-bottom: 48px;
    animation: fadeUp 0.6s 0.2s ease both;
  }

  .hero-cta {
    display: flex; gap: 16px; align-items: center;
    animation: fadeUp 0.6s 0.3s ease both;
  }
  .btn-primary {
    display: inline-flex; align-items: center; gap: 10px;
    background: var(--accent);
    color: #0a0a0a;
    padding: 14px 28px;
    font-family: 'DM Mono', monospace;
    font-size: 12px;
    font-weight: 400;
    letter-spacing: 1px;
    text-transform: uppercase;
    text-decoration: none;
    border: none;
    transition: all 0.2s ease;
    position: relative;
    overflow: hidden;
  }
  .btn-primary::after {
    content: '';
    position: absolute; inset: 0;
    background: rgba(0,0,0,0.15);
    transform: scaleX(0);
    transform-origin: left;
    transition: transform 0.2s ease;
  }
  .btn-primary:hover::after { transform: scaleX(1); }
  .btn-secondary {
    display: inline-flex; align-items: center; gap: 8px;
    color: var(--text-muted);
    font-size: 12px;
    letter-spacing: 1px;
    text-transform: uppercase;
    text-decoration: none;
    transition: color 0.2s;
  }
  .btn-secondary:hover { color: var(--text); }
  .btn-secondary .arrow { transition: transform 0.2s; }
  .btn-secondary:hover .arrow { transform: translateX(4px); }

  .hero-scroll {
    position: absolute; bottom: 40px; right: 60px;
    display: flex; flex-direction: column; align-items: center; gap: 8px;
    color: var(--text-dim);
    font-size: 10px;
    letter-spacing: 2px;
    text-transform: uppercase;
    writing-mode: vertical-rl;
  }
  .scroll-line {
    width: 1px; height: 60px;
    background: linear-gradient(to bottom, var(--border), transparent);
    animation: scrollAnim 1.5s ease-in-out infinite;
  }
  @keyframes scrollAnim {
    0% { transform: scaleY(0); transform-origin: top; }
    50% { transform: scaleY(1); transform-origin: top; }
    50.1% { transform-origin: bottom; }
    100% { transform: scaleY(0); transform-origin: bottom; }
  }

  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(30px); }
    to { opacity: 1; transform: translateY(0); }
  }

  /* Stats bar */
  .stats-bar {
    border-top: 1px solid var(--border);
    border-bottom: 1px solid var(--border);
    display: grid; grid-template-columns: repeat(4, 1fr);
    position: relative; z-index: 1;
  }
  .stat-item {
    padding: 32px 60px;
    border-right: 1px solid var(--border);
    position: relative;
    overflow: hidden;
  }
  .stat-item:last-child { border-right: none; }
  .stat-item::before {
    content: '';
    position: absolute; top: 0; left: 0; right: 0;
    height: 2px;
    background: var(--accent);
    transform: scaleX(0);
    transform-origin: left;
    transition: transform 0.4s ease;
  }
  .stat-item:hover::before { transform: scaleX(1); }
  .stat-number {
    font-family: 'Syne', sans-serif;
    font-weight: 800;
    font-size: 42px;
    color: var(--text);
    letter-spacing: -2px;
    line-height: 1;
    margin-bottom: 6px;
  }
  .stat-number span { color: var(--accent); }
  .stat-label {
    font-size: 11px;
    color: var(--text-muted);
    letter-spacing: 1.5px;
    text-transform: uppercase;
  }

  /* Section commons */
  section { padding: 100px 60px; position: relative; }
  .section-label {
    font-size: 10px;
    letter-spacing: 3px;
    text-transform: uppercase;
    color: var(--accent);
    margin-bottom: 16px;
    display: flex; align-items: center; gap: 12px;
  }
  .section-label::after {
    content: '';
    display: block;
    width: 40px; height: 1px;
    background: var(--accent);
  }
  .section-title {
    font-family: 'Syne', sans-serif;
    font-weight: 800;
    font-size: clamp(32px, 4vw, 52px);
    letter-spacing: -2px;
    line-height: 1.05;
    margin-bottom: 60px;
  }

  /* Skills */
  .skills-section { background: var(--surface); }
  .skills-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 1px;
    background: var(--border);
    border: 1px solid var(--border);
  }
  .skill-category {
    background: var(--surface);
    padding: 48px;
    transition: background 0.2s;
  }
  .skill-category:hover { background: var(--surface2); }
  .skill-cat-header {
    display: flex; align-items: center; gap: 12px;
    margin-bottom: 32px;
  }
  .skill-cat-icon {
    width: 36px; height: 36px;
    background: var(--bg);
    border: 1px solid var(--border);
    display: flex; align-items: center; justify-content: center;
    font-size: 16px;
  }
  .skill-cat-name {
    font-family: 'Syne', sans-serif;
    font-weight: 700;
    font-size: 16px;
    letter-spacing: -0.5px;
  }
  .skill-tags {
    display: flex; flex-wrap: wrap; gap: 8px;
  }
  .skill-tag {
    padding: 8px 14px;
    background: var(--bg);
    border: 1px solid var(--border);
    font-size: 11px;
    letter-spacing: 0.5px;
    color: var(--text-muted);
    transition: all 0.2s ease;
    position: relative;
    overflow: hidden;
  }
  .skill-tag:hover {
    border-color: var(--accent);
    color: var(--accent);
    background: rgba(232,255,71,0.05);
  }
  .skill-tag.highlight {
    border-color: rgba(232,255,71,0.3);
    color: var(--accent);
    background: rgba(232,255,71,0.08);
  }

  /* Projects */
  .projects-section {}
  .projects-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 1px;
    background: var(--border);
    border: 1px solid var(--border);
  }
  .project-card {
    background: var(--bg);
    padding: 40px;
    position: relative;
    overflow: hidden;
    transition: background 0.3s;
    display: flex; flex-direction: column;
  }
  .project-card:hover { background: var(--surface); }
  .project-card::before {
    content: '';
    position: absolute; top: 0; left: 0; right: 0;
    height: 2px;
    background: linear-gradient(90deg, var(--accent), var(--accent3));
    transform: scaleX(0);
    transform-origin: left;
    transition: transform 0.3s ease;
  }
  .project-card:hover::before { transform: scaleX(1); }
  .project-number {
    font-size: 11px;
    color: var(--text-dim);
    letter-spacing: 2px;
    margin-bottom: 24px;
  }
  .project-title {
    font-family: 'Syne', sans-serif;
    font-weight: 700;
    font-size: 22px;
    letter-spacing: -0.5px;
    margin-bottom: 12px;
    color: var(--text);
  }
  .project-desc {
    font-size: 12px;
    line-height: 1.8;
    color: var(--text-muted);
    flex: 1;
    margin-bottom: 28px;
  }
  .project-stack {
    display: flex; flex-wrap: wrap; gap: 6px;
    margin-bottom: 28px;
  }
  .stack-pill {
    padding: 4px 10px;
    font-size: 10px;
    letter-spacing: 0.5px;
    border: 1px solid var(--border);
    color: var(--text-dim);
  }
  .stack-pill.active {
    border-color: rgba(0,212,255,0.3);
    color: var(--accent3);
  }
  .project-link {
    display: inline-flex; align-items: center; gap: 8px;
    font-size: 11px;
    letter-spacing: 1px;
    text-transform: uppercase;
    color: var(--text-muted);
    text-decoration: none;
    transition: color 0.2s;
    margin-top: auto;
  }
  .project-link:hover { color: var(--accent); }
  .project-link svg { transition: transform 0.2s; }
  .project-link:hover svg { transform: translate(3px, -3px); }

  /* Experience */
  .experience-section { background: var(--surface); }
  .exp-list { display: flex; flex-direction: column; }
  .exp-item {
    display: grid;
    grid-template-columns: 200px 1fr;
    gap: 40px;
    padding: 40px 0;
    border-bottom: 1px solid var(--border);
    align-items: start;
    position: relative;
  }
  .exp-item::before {
    content: '';
    position: absolute;
    left: 200px; top: 0; bottom: 0;
    width: 1px;
    background: var(--border);
  }
  .exp-date {
    font-size: 11px;
    color: var(--text-muted);
    letter-spacing: 1px;
    padding-top: 4px;
  }
  .exp-content { padding-left: 40px; }
  .exp-title {
    font-family: 'Syne', sans-serif;
    font-weight: 700;
    font-size: 20px;
    letter-spacing: -0.5px;
    margin-bottom: 4px;
  }
  .exp-company {
    font-size: 12px;
    color: var(--accent);
    margin-bottom: 16px;
    letter-spacing: 0.5px;
  }
  .exp-desc {
    font-size: 12px;
    line-height: 1.8;
    color: var(--text-muted);
    max-width: 600px;
  }

  /* Tech marquee */
  .marquee-section {
    overflow: hidden;
    border-top: 1px solid var(--border);
    border-bottom: 1px solid var(--border);
    padding: 20px 0;
    background: var(--bg);
  }
  .marquee-track {
    display: flex; gap: 60px;
    animation: marquee 20s linear infinite;
    width: max-content;
  }
  .marquee-section:hover .marquee-track { animation-play-state: paused; }
  @keyframes marquee {
    from { transform: translateX(0); }
    to { transform: translateX(-50%); }
  }
  .marquee-item {
    font-family: 'Syne', sans-serif;
    font-size: 14px;
    font-weight: 700;
    color: var(--text-dim);
    letter-spacing: 2px;
    text-transform: uppercase;
    white-space: nowrap;
    transition: color 0.2s;
    display: flex; align-items: center; gap: 12px;
  }
  .marquee-item:hover { color: var(--accent); }
  .marquee-dot {
    width: 4px; height: 4px;
    background: var(--text-dim);
    border-radius: 50%;
  }

  /* Contact */
  .contact-section {
    text-align: center;
    min-height: 60vh;
    display: flex; flex-direction: column;
    align-items: center; justify-content: center;
    position: relative; overflow: hidden;
  }
  .contact-section::before {
    content: '';
    position: absolute;
    width: 400px; height: 400px;
    background: radial-gradient(circle, rgba(232,255,71,0.04) 0%, transparent 70%);
    top: 50%; left: 50%;
    transform: translate(-50%, -50%);
    pointer-events: none;
  }
  .contact-big {
    font-family: 'Syne', sans-serif;
    font-weight: 800;
    font-size: clamp(40px, 7vw, 90px);
    letter-spacing: -3px;
    line-height: 0.95;
    margin-bottom: 32px;
  }
  .contact-big .hollow {
    display: block;
    color: transparent;
    -webkit-text-stroke: 1px rgba(240,237,232,0.15);
  }
  .contact-email {
    display: inline-flex; align-items: center; gap: 12px;
    font-size: 14px;
    color: var(--text-muted);
    text-decoration: none;
    border-bottom: 1px solid var(--border);
    padding-bottom: 6px;
    margin-bottom: 48px;
    transition: all 0.2s;
    letter-spacing: 0.5px;
  }
  .contact-email:hover {
    color: var(--accent);
    border-bottom-color: var(--accent);
  }
  .contact-links {
    display: flex; gap: 24px; align-items: center;
  }
  .contact-link {
    font-size: 11px;
    letter-spacing: 1.5px;
    text-transform: uppercase;
    color: var(--text-muted);
    text-decoration: none;
    transition: color 0.2s;
    position: relative;
  }
  .contact-link::after {
    content: '';
    position: absolute; bottom: -2px; left: 0; right: 0;
    height: 1px;
    background: var(--accent);
    transform: scaleX(0);
    transition: transform 0.2s;
  }
  .contact-link:hover { color: var(--accent); }
  .contact-link:hover::after { transform: scaleX(1); }

  /* Footer */
  footer {
    padding: 24px 60px;
    border-top: 1px solid var(--border);
    display: flex; justify-content: space-between; align-items: center;
    font-size: 11px;
    color: var(--text-dim);
    letter-spacing: 0.5px;
  }

  /* Availability indicator */
  .avail {
    display: inline-flex; align-items: center; gap: 8px;
    color: #4ade80;
    font-size: 11px;
    letter-spacing: 1px;
  }
  .avail-dot {
    width: 6px; height: 6px;
    background: #4ade80;
    border-radius: 50%;
    animation: blink 2s ease-in-out infinite;
  }

  /* Responsive */
  @media (max-width: 900px) {
    nav { padding: 20px 24px; }
    .nav-links { display: none; }
    section { padding: 60px 24px; }
    .hero { padding: 100px 24px 60px; }
    .hero-name { letter-spacing: -2px; }
    .stats-bar { grid-template-columns: repeat(2, 1fr); }
    .stat-item { padding: 24px; }
    .skills-grid { grid-template-columns: 1fr; }
    .projects-grid { grid-template-columns: 1fr; }
    .exp-item { grid-template-columns: 1fr; gap: 8px; }
    .exp-item::before { display: none; }
    .exp-content { padding-left: 0; }
    footer { flex-direction: column; gap: 12px; text-align: center; }
    .hero-scroll { display: none; }
  }
</style>
</head>
<body>

<div class="cursor" id="cursor"></div>
<div class="cursor-ring" id="cursor-ring"></div>

<!-- Nav -->
<nav id="navbar">
  <a href="#" class="nav-logo">DEV<span>.</span></a>
  <ul class="nav-links">
    <li><a href="#skills">Skills</a></li>
    <li><a href="#projects">Projects</a></li>
    <li><a href="#experience">Experience</a></li>
    <li><a href="#contact">Contact</a></li>
  </ul>
</nav>

<!-- Hero -->
<section class="hero" id="hero">
  <div class="hero-grid-lines"></div>
  <div class="hero-glow"></div>
  <div class="hero-content">
    <div class="hero-badge">
      <span class="dot"></span>
      Available for freelance &amp; fulltime
    </div>
    <h1 class="hero-name">
      FULLSTACK<br>
      <span class="line2">DEVELOPER</span>
    </h1>
    <p class="hero-desc">
      Membangun produk digital dari ujung ke ujung — dari antarmuka yang halus hingga arsitektur backend yang solid. Spesialisasi di JavaScript, PHP, dan ekosistem cloud modern.
    </p>
    <div class="hero-cta">
      <a href="#projects" class="btn-primary">
        Lihat Project
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M1 7h12M7 1l6 6-6 6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>
      </a>
      <a href="#contact" class="btn-secondary">
        Hubungi Saya
        <span class="arrow">→</span>
      </a>
    </div>
  </div>
  <div class="hero-scroll">
    <div class="scroll-line"></div>
    scroll
  </div>
</section>

<!-- Stats -->
<div class="stats-bar">
  <div class="stat-item">
    <div class="stat-number">3<span>+</span></div>
    <div class="stat-label">Tahun Pengalaman</div>
  </div>
  <div class="stat-item">
    <div class="stat-number">20<span>+</span></div>
    <div class="stat-label">Project Selesai</div>
  </div>
  <div class="stat-item">
    <div class="stat-number">8<span>+</span></div>
    <div class="stat-label">Klien Puas</div>
  </div>
  <div class="stat-item">
    <div class="stat-number">2</div>
    <div class="stat-label">Cloud Platform</div>
  </div>
</div>

<!-- Marquee -->
<div class="marquee-section">
  <div class="marquee-track">
    <span class="marquee-item">JavaScript <span class="marquee-dot"></span></span>
    <span class="marquee-item">PHP <span class="marquee-dot"></span></span>
    <span class="marquee-item">React <span class="marquee-dot"></span></span>
    <span class="marquee-item">Next.js <span class="marquee-dot"></span></span>
    <span class="marquee-item">Svelte <span class="marquee-dot"></span></span>
    <span class="marquee-item">Express <span class="marquee-dot"></span></span>
    <span class="marquee-item">AWS <span class="marquee-dot"></span></span>
    <span class="marquee-item">Vercel <span class="marquee-dot"></span></span>
    <span class="marquee-item">REST API <span class="marquee-dot"></span></span>
    <span class="marquee-item">MySQL <span class="marquee-dot"></span></span>
    <!-- duplicate for infinite loop -->
    <span class="marquee-item">JavaScript <span class="marquee-dot"></span></span>
    <span class="marquee-item">PHP <span class="marquee-dot"></span></span>
    <span class="marquee-item">React <span class="marquee-dot"></span></span>
    <span class="marquee-item">Next.js <span class="marquee-dot"></span></span>
    <span class="marquee-item">Svelte <span class="marquee-dot"></span></span>
    <span class="marquee-item">Express <span class="marquee-dot"></span></span>
    <span class="marquee-item">AWS <span class="marquee-dot"></span></span>
    <span class="marquee-item">Vercel <span class="marquee-dot"></span></span>
    <span class="marquee-item">REST API <span class="marquee-dot"></span></span>
    <span class="marquee-item">MySQL <span class="marquee-dot"></span></span>
  </div>
</div>

<!-- Skills -->
<section class="skills-section" id="skills">
  <div class="section-label">Keahlian</div>
  <h2 class="section-title">Tech Stack &amp;<br>Tooling</h2>
  <div class="skills-grid">
    <div class="skill-category">
      <div class="skill-cat-header">
        <div class="skill-cat-icon">⚡</div>
        <div class="skill-cat-name">Frontend</div>
      </div>
      <div class="skill-tags">
        <span class="skill-tag highlight">React</span>
        <span class="skill-tag highlight">Next.js</span>
        <span class="skill-tag highlight">Svelte</span>
        <span class="skill-tag">HTML5</span>
        <span class="skill-tag">CSS3</span>
        <span class="skill-tag">Tailwind CSS</span>
        <span class="skill-tag">TypeScript</span>
        <span class="skill-tag">Vite</span>
        <span class="skill-tag">SvelteKit</span>
      </div>
    </div>
    <div class="skill-category">
      <div class="skill-cat-header">
        <div class="skill-cat-icon">🛠</div>
        <div class="skill-cat-name">Backend</div>
      </div>
      <div class="skill-tags">
        <span class="skill-tag highlight">Node.js</span>
        <span class="skill-tag highlight">Express.js</span>
        <span class="skill-tag highlight">PHP</span>
        <span class="skill-tag">REST API</span>
        <span class="skill-tag">GraphQL</span>
        <span class="skill-tag">MySQL</span>
        <span class="skill-tag">PostgreSQL</span>
        <span class="skill-tag">MongoDB</span>
        <span class="skill-tag">Redis</span>
      </div>
    </div>
    <div class="skill-category">
      <div class="skill-cat-header">
        <div class="skill-cat-icon">☁️</div>
        <div class="skill-cat-name">Cloud &amp; Deploy</div>
      </div>
      <div class="skill-tags">
        <span class="skill-tag highlight">AWS EC2</span>
        <span class="skill-tag highlight">AWS S3</span>
        <span class="skill-tag highlight">Vercel</span>
        <span class="skill-tag">AWS Lambda</span>
        <span class="skill-tag">CloudFront</span>
        <span class="skill-tag">RDS</span>
        <span class="skill-tag">Docker</span>
        <span class="skill-tag">Nginx</span>
      </div>
    </div>
    <div class="skill-category">
      <div class="skill-cat-header">
        <div class="skill-cat-icon">🔧</div>
        <div class="skill-cat-name">Bahasa &amp; Tools</div>
      </div>
      <div class="skill-tags">
        <span class="skill-tag highlight">JavaScript</span>
        <span class="skill-tag highlight">PHP</span>
        <span class="skill-tag">Git</span>
        <span class="skill-tag">GitHub Actions</span>
        <span class="skill-tag">VS Code</span>
        <span class="skill-tag">Postman</span>
        <span class="skill-tag">Figma</span>
        <span class="skill-tag">Linux</span>
      </div>
    </div>
  </div>
</section>

<!-- Projects -->
<section id="projects">
  <div class="section-label">Portfolio</div>
  <h2 class="section-title">Project<br>Terpilih</h2>
  <div class="projects-grid">

    <div class="project-card">
      <div class="project-number">01</div>
      <div class="project-title">E-Commerce Platform</div>
      <p class="project-desc">Platform toko online lengkap dengan manajemen produk, checkout, payment gateway, dan dashboard admin realtime. Dioptimasi untuk performa dan konversi tinggi.</p>
      <div class="project-stack">
        <span class="stack-pill active">Next.js</span>
        <span class="stack-pill active">Express</span>
        <span class="stack-pill">MySQL</span>
        <span class="stack-pill active">AWS S3</span>
        <span class="stack-pill active">Vercel</span>
      </div>
      <a href="#" class="project-link">
        Lihat Detail
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M1 1h12v12M1 13L13 1" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/></svg>
      </a>
    </div>

    <div class="project-card">
      <div class="project-number">02</div>
      <div class="project-title">SaaS Dashboard</div>
      <p class="project-desc">Aplikasi analitik berbasis SaaS dengan visualisasi data realtime, multi-tenant authentication, subscription billing, dan laporan yang bisa di-export.</p>
      <div class="project-stack">
        <span class="stack-pill active">React</span>
        <span class="stack-pill active">Node.js</span>
        <span class="stack-pill">PostgreSQL</span>
        <span class="stack-pill active">AWS EC2</span>
        <span class="stack-pill">Redis</span>
      </div>
      <a href="#" class="project-link">
        Lihat Detail
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M1 1h12v12M1 13L13 1" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/></svg>
      </a>
    </div>

    <div class="project-card">
      <div class="project-number">03</div>
      <div class="project-title">Company Profile CMS</div>
      <p class="project-desc">Website company profile dengan CMS custom berbasis PHP, mudah dikelola klien non-teknis, dilengkapi SEO optimization dan integrasi media sosial.</p>
      <div class="project-stack">
        <span class="stack-pill active">PHP</span>
        <span class="stack-pill active">Svelte</span>
        <span class="stack-pill">MySQL</span>
        <span class="stack-pill active">Vercel</span>
        <span class="stack-pill">REST API</span>
      </div>
      <a href="#" class="project-link">
        Lihat Detail
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M1 1h12v12M1 13L13 1" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/></svg>
      </a>
    </div>

    <div class="project-card">
      <div class="project-number">04</div>
      <div class="project-title">Booking &amp; Scheduling App</div>
      <p class="project-desc">Aplikasi booking jadwal untuk layanan profesional dengan notifikasi email otomatis, manajemen kalender, dan integrasi payment midtrans.</p>
      <div class="project-stack">
        <span class="stack-pill active">Next.js</span>
        <span class="stack-pill active">Express</span>
        <span class="stack-pill">MongoDB</span>
        <span class="stack-pill active">AWS Lambda</span>
        <span class="stack-pill active">Vercel</span>
      </div>
      <a href="#" class="project-link">
        Lihat Detail
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M1 1h12v12M1 13L13 1" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/></svg>
      </a>
    </div>

    <div class="project-card">
      <div class="project-number">05</div>
      <div class="project-title">Internal HRIS System</div>
      <p class="project-desc">Sistem manajemen SDM internal untuk perusahaan menengah — absensi, penggajian otomatis, cuti, performa karyawan, dan laporan HR terintegrasi.</p>
      <div class="project-stack">
        <span class="stack-pill active">React</span>
        <span class="stack-pill active">PHP</span>
        <span class="stack-pill">MySQL</span>
        <span class="stack-pill active">AWS EC2</span>
        <span class="stack-pill">Docker</span>
      </div>
      <a href="#" class="project-link">
        Lihat Detail
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M1 1h12v12M1 13L13 1" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/></svg>
      </a>
    </div>

    <div class="project-card">
      <div class="project-number">06</div>
      <div class="project-title">Realtime Chat App</div>
      <p class="project-desc">Aplikasi chat realtime dengan WebSocket, grup percakapan, berbagi file, notifikasi push, dan enkripsi end-to-end untuk keamanan komunikasi.</p>
      <div class="project-stack">
        <span class="stack-pill active">Svelte</span>
        <span class="stack-pill active">Node.js</span>
        <span class="stack-pill">Socket.io</span>
        <span class="stack-pill active">AWS</span>
        <span class="stack-pill">Redis</span>
      </div>
      <a href="#" class="project-link">
        Lihat Detail
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M1 1h12v12M1 13L13 1" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/></svg>
      </a>
    </div>

  </div>
</section>

<!-- Experience -->
<section class="experience-section" id="experience">
  <div class="section-label">Perjalanan</div>
  <h2 class="section-title">Pengalaman<br>Kerja</h2>
  <div class="exp-list">
    <div class="exp-item">
      <div class="exp-date">2023 — Sekarang</div>
      <div class="exp-content">
        <div class="exp-title">Senior Fullstack Developer</div>
        <div class="exp-company">Freelance / Remote</div>
        <p class="exp-desc">Menangani berbagai project dari klien lokal dan internasional. Membangun aplikasi web end-to-end menggunakan Next.js, Express, dan AWS. Mengelola deployment, monitoring, dan optimasi performa production environment.</p>
      </div>
    </div>
    <div class="exp-item">
      <div class="exp-date">2022 — 2023</div>
      <div class="exp-content">
        <div class="exp-title">Fullstack Developer</div>
        <div class="exp-company">Startup Teknologi, Jakarta</div>
        <p class="exp-desc">Mengembangkan fitur-fitur inti produk SaaS B2B. Bertanggung jawab atas arsitektur frontend React dan backend Express. Berkolaborasi dengan tim desainer dan product manager dalam sprint Agile.</p>
      </div>
    </div>
    <div class="exp-item">
      <div class="exp-date">2021 — 2022</div>
      <div class="exp-content">
        <div class="exp-title">Web Developer</div>
        <div class="exp-company">Digital Agency, Bandung</div>
        <p class="exp-desc">Membangun website dan aplikasi web untuk klien dari berbagai industri. Menggunakan PHP dan JavaScript untuk project-project klien. Belajar best practice CI/CD dan deployment ke cloud.</p>
      </div>
    </div>
  </div>
</section>

<!-- Contact -->
<section class="contact-section" id="contact">
  <div class="section-label" style="justify-content:center; margin-bottom: 24px;">Kontak</div>
  <h2 class="contact-big">
    Mari<br>
    <span class="hollow">Berkolaborasi</span>
  </h2>
  <a href="mailto:hello@devportfolio.id" class="contact-email">
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><rect x="1" y="2.5" width="12" height="9" rx="1" stroke="currentColor" stroke-width="1.2"/><path d="M1 4l6 4 6-4" stroke="currentColor" stroke-width="1.2"/></svg>
    hello@devportfolio.id
  </a>
  <div class="contact-links">
    <a href="#" class="contact-link">GitHub</a>
    <span style="color: var(--text-dim)">·</span>
    <a href="#" class="contact-link">LinkedIn</a>
    <span style="color: var(--text-dim)">·</span>
    <a href="#" class="contact-link">Twitter/X</a>
    <span style="color: var(--text-dim)">·</span>
    <a href="#" class="contact-link">CV/Resume</a>
  </div>
</section>

<!-- Footer -->
<footer>
  <span>© 2024 — Fullstack Developer Portfolio</span>
  <span class="avail"><span class="avail-dot"></span>Open to work</span>
  <span>Dibuat dengan ☕ dan banyak coffee</span>
</footer>

<script>
  // Custom cursor
  const cursor = document.getElementById('cursor');
  const ring = document.getElementById('cursor-ring');
  let mouseX = 0, mouseY = 0;
  let ringX = 0, ringY = 0;

  document.addEventListener('mousemove', e => {
    mouseX = e.clientX; mouseY = e.clientY;
    cursor.style.left = mouseX + 'px';
    cursor.style.top = mouseY + 'px';
  });

  function animateRing() {
    ringX += (mouseX - ringX) * 0.12;
    ringY += (mouseY - ringY) * 0.12;
    ring.style.left = ringX + 'px';
    ring.style.top = ringY + 'px';
    requestAnimationFrame(animateRing);
  }
  animateRing();

  document.querySelectorAll('a, button, .skill-tag, .project-card').forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursor.style.transform = 'translate(-50%, -50%) scale(2.5)';
      ring.style.width = '60px';
      ring.style.height = '60px';
      ring.style.borderColor = 'rgba(232,255,71,0.6)';
    });
    el.addEventListener('mouseleave', () => {
      cursor.style.transform = 'translate(-50%, -50%) scale(1)';
      ring.style.width = '36px';
      ring.style.height = '36px';
      ring.style.borderColor = 'rgba(232,255,71,0.4)';
    });
  });

  // Navbar scroll
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 60) navbar.classList.add('scrolled');
    else navbar.classList.remove('scrolled');
  });

  // Scroll reveal
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.project-card, .skill-category, .exp-item, .stat-item').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(24px)';
    el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    observer.observe(el);
  });

  // Counter animation
  function animateCounter(el) {
    const target = parseInt(el.textContent);
    let current = 0;
    const step = target / 30;
    const timer = setInterval(() => {
      current += step;
      if (current >= target) { current = target; clearInterval(timer); }
      el.textContent = Math.floor(current) + (el.nextSibling?.textContent || '');
    }, 40);
  }

  const statsObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.querySelectorAll('.stat-number').forEach(n => {
          const span = n.querySelector('span');
          const suffix = span ? span.textContent : '';
          const num = parseInt(n.textContent);
          let c = 0;
          const interval = setInterval(() => {
            c++;
            n.innerHTML = c + '<span>' + suffix + '</span>';
            if (c >= num) clearInterval(interval);
          }, 50);
        });
        statsObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  document.querySelector('.stats-bar') && statsObserver.observe(document.querySelector('.stats-bar'));
</script>
</body>
</html>
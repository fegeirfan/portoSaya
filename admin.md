<!DOCTYPE html>
<html lang="id">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Admin — Portfolio CMS</title>
<link href="https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=DM+Mono:ital,wght@0,300;0,400;1,300&display=swap" rel="stylesheet">
<style>
:root {
  --bg: #080808;
  --surface: #101010;
  --surface2: #161616;
  --surface3: #1e1e1e;
  --border: #1f1f1f;
  --border2: #2a2a2a;
  --text: #f0ede8;
  --text-muted: #555;
  --text-dim: #333;
  --accent: #e8ff47;
  --accent-dim: rgba(232,255,71,0.08);
  --accent2: #ff6b35;
  --accent3: #00d4ff;
  --red: #ff4444;
  --green: #4ade80;
  --sidebar-w: 240px;
}

* { margin:0; padding:0; box-sizing:border-box; }
html, body { height:100%; }
body {
  background: var(--bg);
  color: var(--text);
  font-family: 'DM Mono', monospace;
  font-size: 13px;
  display: flex;
  overflow: hidden;
}

/* ─── LOGIN SCREEN ─── */
#login-screen {
  position: fixed; inset: 0; z-index: 999;
  background: var(--bg);
  display: flex; align-items: center; justify-content: center;
}
.login-card {
  width: 380px;
  border: 1px solid var(--border2);
  background: var(--surface);
}
.login-header {
  padding: 32px 32px 24px;
  border-bottom: 1px solid var(--border);
}
.login-logo {
  font-family: 'Syne', sans-serif;
  font-weight: 800;
  font-size: 20px;
  letter-spacing: -0.5px;
  margin-bottom: 6px;
}
.login-logo span { color: var(--accent); }
.login-sub { font-size: 11px; color: var(--text-muted); letter-spacing: 0.5px; }
.login-body { padding: 28px 32px; }
.field { margin-bottom: 16px; }
.field label {
  display: block;
  font-size: 10px; letter-spacing: 1.5px; text-transform: uppercase;
  color: var(--text-muted); margin-bottom: 8px;
}
.field input {
  width: 100%; padding: 11px 14px;
  background: var(--bg); border: 1px solid var(--border2);
  color: var(--text); font-family: 'DM Mono', monospace; font-size: 13px;
  outline: none; transition: border 0.2s;
}
.field input:focus { border-color: var(--accent); }
.btn-login {
  width: 100%; padding: 13px;
  background: var(--accent); color: #080808;
  border: none; font-family: 'DM Mono', monospace;
  font-size: 11px; letter-spacing: 2px; text-transform: uppercase;
  cursor: pointer; transition: opacity 0.2s; margin-top: 8px;
}
.btn-login:hover { opacity: 0.88; }
.login-hint {
  font-size: 10px; color: var(--text-dim); text-align: center;
  margin-top: 16px; letter-spacing: 0.5px;
}

/* ─── LAYOUT ─── */
#app { display: none; width: 100%; height: 100vh; overflow: hidden; }

/* Sidebar */
.sidebar {
  width: var(--sidebar-w); height: 100vh;
  background: var(--surface); border-right: 1px solid var(--border);
  display: flex; flex-direction: column;
  flex-shrink: 0;
}
.sidebar-top {
  padding: 24px 20px 20px;
  border-bottom: 1px solid var(--border);
}
.sidebar-logo {
  font-family: 'Syne', sans-serif; font-weight: 800;
  font-size: 16px; letter-spacing: -0.5px; margin-bottom: 4px;
}
.sidebar-logo span { color: var(--accent); }
.sidebar-sub { font-size: 10px; color: var(--text-muted); letter-spacing: 1px; text-transform: uppercase; }

.nav-group { padding: 16px 12px 8px; }
.nav-group-label {
  font-size: 9px; letter-spacing: 2px; text-transform: uppercase;
  color: var(--text-dim); padding: 0 8px; margin-bottom: 6px;
}
.nav-item {
  display: flex; align-items: center; gap: 10px;
  padding: 9px 10px; border-radius: 0;
  color: var(--text-muted); cursor: pointer;
  transition: all 0.15s; font-size: 12px;
  border: 1px solid transparent;
  margin-bottom: 2px; letter-spacing: 0.3px;
}
.nav-item:hover { color: var(--text); background: var(--surface2); }
.nav-item.active {
  color: var(--accent); background: var(--accent-dim);
  border-color: rgba(232,255,71,0.15);
}
.nav-item .nav-icon { font-size: 14px; width: 20px; text-align: center; }
.nav-badge {
  margin-left: auto; background: var(--accent); color: #080808;
  font-size: 9px; padding: 2px 6px; font-weight: 600;
  border-radius: 0;
}

.sidebar-bottom {
  margin-top: auto; padding: 16px 12px;
  border-top: 1px solid var(--border);
}
.sidebar-user {
  display: flex; align-items: center; gap: 10px;
  padding: 8px 10px;
}
.user-avatar {
  width: 30px; height: 30px;
  background: var(--accent); color: #080808;
  display: flex; align-items: center; justify-content: center;
  font-family: 'Syne', sans-serif; font-weight: 800; font-size: 13px;
}
.user-name { font-size: 12px; color: var(--text); }
.user-role { font-size: 10px; color: var(--text-muted); }
.btn-logout {
  width: 100%; padding: 9px; margin-top: 8px;
  background: transparent; border: 1px solid var(--border2);
  color: var(--text-muted); font-family: 'DM Mono', monospace;
  font-size: 10px; letter-spacing: 1.5px; text-transform: uppercase;
  cursor: pointer; transition: all 0.15s;
}
.btn-logout:hover { border-color: var(--red); color: var(--red); }

/* Main area */
.main {
  flex: 1; overflow-y: auto;
  display: flex; flex-direction: column;
}

/* Topbar */
.topbar {
  padding: 0 32px;
  height: 56px; min-height: 56px;
  border-bottom: 1px solid var(--border);
  display: flex; align-items: center; justify-content: space-between;
  background: var(--surface); position: sticky; top: 0; z-index: 10;
}
.topbar-title {
  font-family: 'Syne', sans-serif; font-weight: 700;
  font-size: 16px; letter-spacing: -0.5px;
}
.topbar-actions { display: flex; gap: 10px; align-items: center; }
.status-dot {
  display: flex; align-items: center; gap: 6px;
  font-size: 10px; color: var(--text-muted); letter-spacing: 0.5px;
}
.dot-green { width:6px; height:6px; background: var(--green); border-radius:50%; animation: blink 2s infinite; }
@keyframes blink { 0%,100%{opacity:1} 50%{opacity:0.3} }

/* Content area */
.content { padding: 28px 32px; flex: 1; }

/* Page sections */
.page { display: none; }
.page.active { display: block; }

/* Cards */
.card {
  background: var(--surface); border: 1px solid var(--border);
  margin-bottom: 20px;
}
.card-header {
  padding: 18px 24px; border-bottom: 1px solid var(--border);
  display: flex; align-items: center; justify-content: space-between;
}
.card-title {
  font-family: 'Syne', sans-serif; font-weight: 700;
  font-size: 14px; letter-spacing: -0.3px;
  display: flex; align-items: center; gap: 10px;
}
.card-title .icon { font-size: 16px; }
.card-body { padding: 24px; }

/* Buttons */
.btn {
  display: inline-flex; align-items: center; gap: 6px;
  padding: 8px 16px; font-family: 'DM Mono', monospace;
  font-size: 11px; letter-spacing: 1px; text-transform: uppercase;
  cursor: pointer; border: none; transition: all 0.15s;
}
.btn-accent { background: var(--accent); color: #080808; }
.btn-accent:hover { opacity: 0.88; }
.btn-ghost {
  background: transparent; border: 1px solid var(--border2);
  color: var(--text-muted);
}
.btn-ghost:hover { border-color: var(--text-muted); color: var(--text); }
.btn-danger {
  background: transparent; border: 1px solid transparent;
  color: var(--text-dim);
}
.btn-danger:hover { color: var(--red); border-color: rgba(255,68,68,0.3); }
.btn-sm { padding: 5px 10px; font-size: 10px; }

/* Form elements */
.form-row { margin-bottom: 16px; }
.form-row label {
  display: block; font-size: 10px; letter-spacing: 1.5px;
  text-transform: uppercase; color: var(--text-muted); margin-bottom: 7px;
}
.form-row input, .form-row textarea, .form-row select {
  width: 100%; padding: 10px 13px;
  background: var(--bg); border: 1px solid var(--border2);
  color: var(--text); font-family: 'DM Mono', monospace; font-size: 12px;
  outline: none; transition: border 0.2s; resize: vertical;
}
.form-row input:focus, .form-row textarea:focus, .form-row select:focus {
  border-color: var(--accent);
}
.form-row select option { background: var(--surface2); }
.form-row textarea { min-height: 80px; }
.form-2col { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
.form-3col { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 16px; }
.form-actions {
  display: flex; justify-content: flex-end; gap: 10px;
  padding-top: 16px; border-top: 1px solid var(--border); margin-top: 16px;
}

/* Toast */
.toast {
  position: fixed; bottom: 28px; right: 28px; z-index: 9999;
  background: var(--surface); border: 1px solid var(--border2);
  padding: 14px 20px; display: flex; align-items: center; gap: 12px;
  font-size: 12px; transform: translateY(80px); opacity: 0;
  transition: all 0.3s ease; pointer-events: none;
  min-width: 260px;
}
.toast.show { transform: translateY(0); opacity: 1; }
.toast-icon { font-size: 16px; }
.toast.success { border-left: 3px solid var(--green); }
.toast.error { border-left: 3px solid var(--red); }

/* Skills page */
.skills-list { display: flex; flex-direction: column; gap: 0; }
.skill-item {
  display: flex; align-items: center; gap: 0;
  border-bottom: 1px solid var(--border);
  transition: background 0.15s;
}
.skill-item:hover { background: var(--surface2); }
.skill-item:last-child { border-bottom: none; }
.skill-item-drag {
  padding: 0 14px; color: var(--text-dim); cursor: grab;
  font-size: 16px; user-select: none;
}
.skill-item-body { flex: 1; display: flex; align-items: center; gap: 14px; padding: 12px 0; }
.skill-pill {
  padding: 5px 13px; border: 1px solid var(--border2);
  font-size: 11px; color: var(--text-muted); background: var(--bg);
}
.skill-pill.hl { border-color: rgba(232,255,71,0.3); color: var(--accent); background: var(--accent-dim); }
.skill-cat-badge {
  font-size: 9px; letter-spacing: 1px; text-transform: uppercase;
  color: var(--text-dim); padding: 3px 8px; border: 1px solid var(--border);
}
.skill-item-actions { display: flex; gap: 0; padding-right: 8px; }

/* Category filter tabs */
.tabs { display: flex; gap: 0; margin-bottom: 20px; border-bottom: 1px solid var(--border); }
.tab {
  padding: 10px 20px; font-size: 11px; letter-spacing: 1px;
  text-transform: uppercase; color: var(--text-muted);
  cursor: pointer; border-bottom: 2px solid transparent;
  transition: all 0.15s; margin-bottom: -1px;
}
.tab.active { color: var(--accent); border-bottom-color: var(--accent); }
.tab:hover { color: var(--text); }

/* Projects table */
.proj-grid { display: flex; flex-direction: column; gap: 0; }
.proj-item {
  display: grid; grid-template-columns: 32px 1fr 160px 80px 90px;
  gap: 16px; align-items: center;
  padding: 14px 20px; border-bottom: 1px solid var(--border);
  transition: background 0.15s;
}
.proj-item:hover { background: var(--surface2); }
.proj-item.header {
  font-size: 10px; letter-spacing: 1.5px; text-transform: uppercase;
  color: var(--text-dim); padding: 10px 20px; background: var(--surface2);
}
.proj-num { color: var(--text-dim); font-size: 11px; }
.proj-info .proj-title-text {
  font-family: 'Syne', sans-serif; font-weight: 600; font-size: 14px;
  letter-spacing: -0.3px; margin-bottom: 3px;
}
.proj-info .proj-desc-text {
  font-size: 11px; color: var(--text-muted);
  overflow: hidden; text-overflow: ellipsis; white-space: nowrap; max-width: 400px;
}
.stack-chips { display: flex; flex-wrap: wrap; gap: 4px; }
.chip {
  font-size: 9px; padding: 2px 7px; border: 1px solid var(--border2);
  color: var(--text-dim); letter-spacing: 0.5px;
}
.chip.cyan { border-color: rgba(0,212,255,0.25); color: var(--accent3); }
.status-badge {
  display: inline-flex; align-items: center; gap: 5px;
  font-size: 10px; padding: 3px 8px; letter-spacing: 0.5px;
}
.status-badge.live { color: var(--green); background: rgba(74,222,128,0.08); border: 1px solid rgba(74,222,128,0.2); }
.status-badge.wip { color: var(--accent2); background: rgba(255,107,53,0.08); border: 1px solid rgba(255,107,53,0.2); }
.proj-actions { display: flex; gap: 0; }

/* Contact page */
.contact-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }
.social-list { display: flex; flex-direction: column; gap: 0; }
.social-item {
  display: flex; align-items: center; gap: 16px;
  padding: 14px 0; border-bottom: 1px solid var(--border);
}
.social-item:last-child { border-bottom: none; }
.social-platform {
  width: 100px; font-size: 11px; color: var(--text-muted);
  letter-spacing: 0.5px; text-transform: uppercase;
}
.social-url {
  flex: 1; padding: 8px 12px; background: var(--bg);
  border: 1px solid var(--border2); color: var(--text);
  font-family: 'DM Mono', monospace; font-size: 12px;
  outline: none; transition: border 0.2s;
}
.social-url:focus { border-color: var(--accent); }
.social-enabled {
  display: flex; align-items: center; gap: 8px;
  font-size: 11px; color: var(--text-muted);
}
.toggle {
  width: 36px; height: 20px; background: var(--border2);
  border-radius: 10px; cursor: pointer; position: relative;
  transition: background 0.2s;
}
.toggle.on { background: var(--accent); }
.toggle::after {
  content: ''; position: absolute; top: 3px; left: 3px;
  width: 14px; height: 14px; background: var(--surface);
  border-radius: 50%; transition: left 0.2s;
}
.toggle.on::after { left: 19px; background: #080808; }

/* Overview stats */
.overview-grid { display: grid; grid-template-columns: repeat(4,1fr); gap: 1px; background: var(--border); border: 1px solid var(--border); margin-bottom: 20px; }
.ov-card {
  background: var(--surface); padding: 24px;
  position: relative; overflow: hidden;
}
.ov-card::before {
  content: ''; position: absolute; top: 0; left: 0; right: 0;
  height: 2px; background: var(--accent); transform: scaleX(0);
  transform-origin: left; transition: transform 0.3s;
}
.ov-card:hover::before { transform: scaleX(1); }
.ov-number {
  font-family: 'Syne', sans-serif; font-weight: 800;
  font-size: 36px; letter-spacing: -2px; margin-bottom: 4px;
}
.ov-number span { color: var(--accent); }
.ov-label { font-size: 10px; color: var(--text-muted); letter-spacing: 1.5px; text-transform: uppercase; }
.ov-icon { position: absolute; top: 20px; right: 20px; font-size: 24px; opacity: 0.08; }

/* Modal */
.modal-overlay {
  position: fixed; inset: 0; background: rgba(0,0,0,0.7);
  z-index: 100; display: none; align-items: center; justify-content: center;
  backdrop-filter: blur(4px);
}
.modal-overlay.open { display: flex; }
.modal {
  background: var(--surface); border: 1px solid var(--border2);
  width: 560px; max-height: 85vh; overflow-y: auto;
  animation: modalIn 0.2s ease;
}
@keyframes modalIn { from { opacity:0; transform: scale(0.96) translateY(10px); } to { opacity:1; transform: scale(1); } }
.modal-header {
  padding: 20px 24px; border-bottom: 1px solid var(--border);
  display: flex; align-items: center; justify-content: space-between;
  position: sticky; top: 0; background: var(--surface); z-index: 1;
}
.modal-title { font-family:'Syne',sans-serif; font-weight:700; font-size:16px; letter-spacing:-0.3px; }
.modal-close {
  width:30px; height:30px; display:flex; align-items:center; justify-content:center;
  color:var(--text-muted); cursor:pointer; font-size:18px;
  border:1px solid transparent; transition: all 0.15s;
}
.modal-close:hover { border-color:var(--border2); color:var(--text); }
.modal-body { padding: 24px; }

/* Scrollbar */
::-webkit-scrollbar { width: 4px; }
::-webkit-scrollbar-track { background: var(--bg); }
::-webkit-scrollbar-thumb { background: var(--border2); }
::-webkit-scrollbar-thumb:hover { background: var(--text-dim); }

/* Unsaved badge */
.unsaved-badge {
  display: inline-flex; align-items: center; gap: 5px;
  font-size: 10px; color: var(--accent2); background: rgba(255,107,53,0.1);
  border: 1px solid rgba(255,107,53,0.25); padding: 3px 9px; letter-spacing: 0.5px;
}
</style>
</head>
<body>

<!-- LOGIN -->
<div id="login-screen">
  <div class="login-card">
    <div class="login-header">
      <div class="login-logo">ADMIN<span>.</span></div>
      <div class="login-sub">Portfolio CMS — Restricted Access</div>
    </div>
    <div class="login-body">
      <div class="field">
        <label>Username</label>
        <input type="text" id="login-user" placeholder="admin" autocomplete="off">
      </div>
      <div class="field">
        <label>Password</label>
        <input type="password" id="login-pass" placeholder="••••••••">
      </div>
      <button class="btn-login" onclick="doLogin()">Masuk →</button>
      <div class="login-hint">demo: admin / admin123</div>
    </div>
  </div>
</div>

<!-- APP -->
<div id="app">

  <!-- Sidebar -->
  <aside class="sidebar">
    <div class="sidebar-top">
      <div class="sidebar-logo">DEV<span>.</span>CMS</div>
      <div class="sidebar-sub">Portfolio Admin</div>
    </div>
    <nav>
      <div class="nav-group">
        <div class="nav-group-label">Menu</div>
        <div class="nav-item active" onclick="navigate('overview')">
          <span class="nav-icon">◈</span> Overview
        </div>
        <div class="nav-item" onclick="navigate('skills')">
          <span class="nav-icon">⚡</span> Skills
          <span class="nav-badge" id="badge-skills">0</span>
        </div>
        <div class="nav-item" onclick="navigate('projects')">
          <span class="nav-icon">◧</span> Projects
          <span class="nav-badge" id="badge-projects">0</span>
        </div>
        <div class="nav-item" onclick="navigate('contact')">
          <span class="nav-icon">✉</span> Kontak & Sosmed
        </div>
      </div>
    </nav>
    <div class="sidebar-bottom">
      <div class="sidebar-user">
        <div class="user-avatar">A</div>
        <div>
          <div class="user-name">Admin</div>
          <div class="user-role">Super Admin</div>
        </div>
      </div>
      <button class="btn-logout" onclick="doLogout()">← Keluar</button>
    </div>
  </aside>

  <!-- Main -->
  <div class="main">
    <div class="topbar">
      <div class="topbar-title" id="topbar-title">Overview</div>
      <div class="topbar-actions">
        <span id="unsaved-indicator" style="display:none;" class="unsaved-badge">● Belum tersimpan</span>
        <span class="status-dot"><span class="dot-green"></span> Live</span>
      </div>
    </div>

    <div class="content">

      <!-- ─── OVERVIEW ─── -->
      <div class="page active" id="page-overview">
        <div class="overview-grid">
          <div class="ov-card">
            <div class="ov-icon">⚡</div>
            <div class="ov-number" id="ov-skills">0</div>
            <div class="ov-label">Total Skills</div>
          </div>
          <div class="ov-card">
            <div class="ov-icon">◧</div>
            <div class="ov-number" id="ov-projects">0</div>
            <div class="ov-label">Total Projects</div>
          </div>
          <div class="ov-card">
            <div class="ov-icon">✉</div>
            <div class="ov-number" id="ov-social">0</div>
            <div class="ov-label">Sosmed Aktif</div>
          </div>
          <div class="ov-card">
            <div class="ov-icon">●</div>
            <div class="ov-number" style="font-size:20px; padding-top:8px; color: var(--green)">LIVE</div>
            <div class="ov-label">Status Situs</div>
          </div>
        </div>

        <div class="card">
          <div class="card-header">
            <div class="card-title"><span class="icon">◈</span> Quick Summary</div>
          </div>
          <div class="card-body">
            <div style="display:grid; grid-template-columns:1fr 1fr; gap:20px;">
              <div>
                <div style="font-size:10px;letter-spacing:1.5px;text-transform:uppercase;color:var(--text-muted);margin-bottom:12px;">Skills per Kategori</div>
                <div id="ov-cat-list" style="display:flex;flex-direction:column;gap:8px;"></div>
              </div>
              <div>
                <div style="font-size:10px;letter-spacing:1.5px;text-transform:uppercase;color:var(--text-muted);margin-bottom:12px;">Project Status</div>
                <div id="ov-proj-status" style="display:flex;flex-direction:column;gap:8px;"></div>
              </div>
            </div>
          </div>
        </div>

        <div class="card">
          <div class="card-header">
            <div class="card-title"><span class="icon">ℹ</span> Info Kontak Aktif</div>
          </div>
          <div class="card-body" id="ov-contact-info" style="font-size:12px;line-height:2;color:var(--text-muted);"></div>
        </div>
      </div>

      <!-- ─── SKILLS ─── -->
      <div class="page" id="page-skills">
        <div class="card">
          <div class="card-header">
            <div class="card-title"><span class="icon">⚡</span> Manajemen Skills</div>
            <button class="btn btn-accent" onclick="openSkillModal()">+ Tambah Skill</button>
          </div>
          <div class="card-body" style="padding:0;">
            <div style="padding:16px 24px; border-bottom:1px solid var(--border);">
              <div class="tabs" id="skill-tabs"></div>
            </div>
            <div class="skills-list" id="skills-list"></div>
          </div>
        </div>
      </div>

      <!-- ─── PROJECTS ─── -->
      <div class="page" id="page-projects">
        <div class="card">
          <div class="card-header">
            <div class="card-title"><span class="icon">◧</span> Manajemen Projects</div>
            <button class="btn btn-accent" onclick="openProjectModal()">+ Tambah Project</button>
          </div>
          <div class="card-body" style="padding:0;">
            <div class="proj-grid">
              <div class="proj-item header">
                <div>#</div><div>Project</div><div>Stack</div><div>Status</div><div>Aksi</div>
              </div>
              <div id="projects-list"></div>
            </div>
          </div>
        </div>
      </div>

      <!-- ─── CONTACT ─── -->
      <div class="page" id="page-contact">
        <div class="contact-grid">
          <div>
            <div class="card">
              <div class="card-header">
                <div class="card-title"><span class="icon">✉</span> Info Email</div>
              </div>
              <div class="card-body">
                <div class="form-row">
                  <label>Email Utama</label>
                  <input type="email" id="c-email" placeholder="hello@yourdomain.com">
                </div>
                <div class="form-row">
                  <label>Email Alternatif</label>
                  <input type="email" id="c-email2" placeholder="backup@yourdomain.com">
                </div>
                <div class="form-row">
                  <label>Nomor WhatsApp</label>
                  <input type="text" id="c-wa" placeholder="+62 812 xxxx xxxx">
                </div>
                <div class="form-row">
                  <label>Lokasi (Kota, Negara)</label>
                  <input type="text" id="c-loc" placeholder="Jakarta, Indonesia">
                </div>
                <div class="form-actions">
                  <button class="btn btn-accent" onclick="saveContact()">Simpan Kontak</button>
                </div>
              </div>
            </div>
          </div>
          <div>
            <div class="card">
              <div class="card-header">
                <div class="card-title"><span class="icon">◉</span> Sosial Media</div>
              </div>
              <div class="card-body" style="padding: 0 24px;">
                <div class="social-list" id="social-list"></div>
                <div style="padding: 16px 0;">
                  <button class="btn btn-accent" onclick="saveSocial()">Simpan Sosmed</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

    </div><!-- /content -->
  </div><!-- /main -->
</div><!-- /app -->

<!-- SKILL MODAL -->
<div class="modal-overlay" id="skill-modal">
  <div class="modal">
    <div class="modal-header">
      <div class="modal-title" id="skill-modal-title">Tambah Skill</div>
      <div class="modal-close" onclick="closeModal('skill-modal')">✕</div>
    </div>
    <div class="modal-body">
      <input type="hidden" id="sk-index" value="-1">
      <div class="form-2col">
        <div class="form-row">
          <label>Nama Skill</label>
          <input type="text" id="sk-name" placeholder="e.g. React">
        </div>
        <div class="form-row">
          <label>Kategori</label>
          <select id="sk-cat">
            <option value="Frontend">Frontend</option>
            <option value="Backend">Backend</option>
            <option value="Cloud & Deploy">Cloud & Deploy</option>
            <option value="Bahasa & Tools">Bahasa & Tools</option>
          </select>
        </div>
      </div>
      <div class="form-row">
        <label>Highlight (Skill Utama)</label>
        <select id="sk-highlight">
          <option value="false">Tidak — tampil normal</option>
          <option value="true">Ya — tampil kuning/highlighted</option>
        </select>
      </div>
      <div class="form-actions">
        <button class="btn btn-ghost" onclick="closeModal('skill-modal')">Batal</button>
        <button class="btn btn-accent" onclick="saveSkill()">Simpan</button>
      </div>
    </div>
  </div>
</div>

<!-- PROJECT MODAL -->
<div class="modal-overlay" id="project-modal">
  <div class="modal">
    <div class="modal-header">
      <div class="modal-title" id="proj-modal-title">Tambah Project</div>
      <div class="modal-close" onclick="closeModal('project-modal')">✕</div>
    </div>
    <div class="modal-body">
      <input type="hidden" id="pj-index" value="-1">
      <div class="form-row">
        <label>Judul Project</label>
        <input type="text" id="pj-title" placeholder="e.g. E-Commerce Platform">
      </div>
      <div class="form-row">
        <label>Deskripsi Singkat</label>
        <textarea id="pj-desc" placeholder="Jelaskan project ini dalam 1-2 kalimat..."></textarea>
      </div>
      <div class="form-row">
        <label>Tech Stack (pisahkan dengan koma)</label>
        <input type="text" id="pj-stack" placeholder="e.g. Next.js, Express, MySQL, AWS S3">
      </div>
      <div class="form-2col">
        <div class="form-row">
          <label>URL Project (opsional)</label>
          <input type="text" id="pj-url" placeholder="https://...">
        </div>
        <div class="form-row">
          <label>Status</label>
          <select id="pj-status">
            <option value="live">Live / Selesai</option>
            <option value="wip">In Progress</option>
          </select>
        </div>
      </div>
      <div class="form-actions">
        <button class="btn btn-ghost" onclick="closeModal('project-modal')">Batal</button>
        <button class="btn btn-accent" onclick="saveProject()">Simpan</button>
      </div>
    </div>
  </div>
</div>

<!-- DELETE CONFIRM MODAL -->
<div class="modal-overlay" id="delete-modal">
  <div class="modal" style="width:380px;">
    <div class="modal-header">
      <div class="modal-title">Konfirmasi Hapus</div>
      <div class="modal-close" onclick="closeModal('delete-modal')">✕</div>
    </div>
    <div class="modal-body">
      <p style="color:var(--text-muted);font-size:12px;line-height:1.7;margin-bottom:20px;">
        Yakin ingin menghapus <strong id="delete-name" style="color:var(--text)"></strong>? Tindakan ini tidak bisa dibatalkan.
      </p>
      <div class="form-actions" style="margin-top:0;padding-top:0;border-top:none;">
        <button class="btn btn-ghost" onclick="closeModal('delete-modal')">Batal</button>
        <button class="btn btn-accent" style="background:var(--red);color:#fff;" onclick="confirmDelete()">Hapus</button>
      </div>
    </div>
  </div>
</div>

<!-- TOAST -->
<div class="toast" id="toast">
  <span class="toast-icon" id="toast-icon">✓</span>
  <span id="toast-msg">Tersimpan!</span>
</div>

<script>
// ─── DATA STORE ───
const defaultData = {
  skills: [
    { name:'React', cat:'Frontend', highlight:true },
    { name:'Next.js', cat:'Frontend', highlight:true },
    { name:'Svelte', cat:'Frontend', highlight:true },
    { name:'HTML5', cat:'Frontend', highlight:false },
    { name:'CSS3', cat:'Frontend', highlight:false },
    { name:'Tailwind CSS', cat:'Frontend', highlight:false },
    { name:'TypeScript', cat:'Frontend', highlight:false },
    { name:'Node.js', cat:'Backend', highlight:true },
    { name:'Express.js', cat:'Backend', highlight:true },
    { name:'PHP', cat:'Backend', highlight:true },
    { name:'REST API', cat:'Backend', highlight:false },
    { name:'MySQL', cat:'Backend', highlight:false },
    { name:'PostgreSQL', cat:'Backend', highlight:false },
    { name:'MongoDB', cat:'Backend', highlight:false },
    { name:'AWS EC2', cat:'Cloud & Deploy', highlight:true },
    { name:'AWS S3', cat:'Cloud & Deploy', highlight:true },
    { name:'Vercel', cat:'Cloud & Deploy', highlight:true },
    { name:'Docker', cat:'Cloud & Deploy', highlight:false },
    { name:'JavaScript', cat:'Bahasa & Tools', highlight:true },
    { name:'Git', cat:'Bahasa & Tools', highlight:false },
    { name:'GitHub Actions', cat:'Bahasa & Tools', highlight:false },
    { name:'Figma', cat:'Bahasa & Tools', highlight:false },
  ],
  projects: [
    { title:'E-Commerce Platform', desc:'Platform toko online lengkap dengan manajemen produk, checkout, payment gateway, dan dashboard admin realtime.', stack:['Next.js','Express','MySQL','AWS S3','Vercel'], status:'live', url:'#' },
    { title:'SaaS Dashboard', desc:'Aplikasi analitik berbasis SaaS dengan visualisasi data realtime, multi-tenant authentication, dan subscription billing.', stack:['React','Node.js','PostgreSQL','AWS EC2','Redis'], status:'live', url:'#' },
    { title:'Company Profile CMS', desc:'Website company profile dengan CMS custom berbasis PHP, mudah dikelola klien non-teknis.', stack:['PHP','Svelte','MySQL','Vercel'], status:'live', url:'#' },
    { title:'Booking App', desc:'Aplikasi booking jadwal untuk layanan profesional dengan notifikasi email otomatis.', stack:['Next.js','Express','MongoDB','AWS Lambda'], status:'wip', url:'' },
    { title:'HRIS System', desc:'Sistem manajemen SDM internal untuk perusahaan menengah — absensi, penggajian otomatis, cuti.', stack:['React','PHP','MySQL','AWS EC2'], status:'live', url:'' },
    { title:'Realtime Chat App', desc:'Aplikasi chat realtime dengan WebSocket, grup percakapan, dan enkripsi end-to-end.', stack:['Svelte','Node.js','Socket.io','AWS'], status:'wip', url:'' },
  ],
  contact: {
    email: 'hello@devportfolio.id',
    email2: '',
    wa: '+62 812 0000 0000',
    location: 'Jakarta, Indonesia',
  },
  social: [
    { platform:'GitHub', url:'https://github.com/username', enabled:true },
    { platform:'LinkedIn', url:'https://linkedin.com/in/username', enabled:true },
    { platform:'Twitter / X', url:'https://twitter.com/username', enabled:true },
    { platform:'Instagram', url:'', enabled:false },
    { platform:'YouTube', url:'', enabled:false },
  ]
};

let state = JSON.parse(JSON.stringify(defaultData));
let currentSkillCat = 'Semua';
let deleteTarget = null;

// ─── LOGIN ───
function doLogin() {
  const u = document.getElementById('login-user').value;
  const p = document.getElementById('login-pass').value;
  if (u === 'admin' && p === 'admin123') {
    document.getElementById('login-screen').style.display = 'none';
    document.getElementById('app').style.display = 'flex';
    initApp();
  } else {
    showToast('Username atau password salah!', 'error');
  }
}
document.addEventListener('keydown', e => {
  if (e.key === 'Enter' && document.getElementById('login-screen').style.display !== 'none') doLogin();
});

function doLogout() {
  document.getElementById('login-screen').style.display = 'flex';
  document.getElementById('app').style.display = 'none';
}

// ─── NAVIGATE ───
function navigate(page) {
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  event.currentTarget.classList.add('active');
  document.getElementById('page-' + page).classList.add('active');
  const titles = { overview:'Overview', skills:'Skills', projects:'Projects', contact:'Kontak & Sosmed' };
  document.getElementById('topbar-title').textContent = titles[page];
  if (page === 'skills') renderSkills();
  if (page === 'projects') renderProjects();
  if (page === 'contact') renderContact();
  if (page === 'overview') renderOverview();
}

// ─── INIT ───
function initApp() {
  renderOverview(); renderSkills(); renderProjects(); renderContact();
  updateBadges();
}

function updateBadges() {
  document.getElementById('badge-skills').textContent = state.skills.length;
  document.getElementById('badge-projects').textContent = state.projects.length;
}

// ─── OVERVIEW ───
function renderOverview() {
  document.getElementById('ov-skills').innerHTML = state.skills.length + '<span></span>';
  document.getElementById('ov-projects').innerHTML = state.projects.length + '<span></span>';
  const activeSocial = state.social.filter(s => s.enabled && s.url).length;
  document.getElementById('ov-social').innerHTML = activeSocial + '<span></span>';

  const cats = {};
  state.skills.forEach(s => { cats[s.cat] = (cats[s.cat]||0)+1; });
  document.getElementById('ov-cat-list').innerHTML = Object.entries(cats).map(([k,v]) =>
    `<div style="display:flex;justify-content:space-between;font-size:12px;">
      <span style="color:var(--text-muted)">${k}</span>
      <span style="color:var(--accent)">${v} skills</span>
    </div>`
  ).join('');

  const live = state.projects.filter(p => p.status==='live').length;
  const wip = state.projects.filter(p => p.status==='wip').length;
  document.getElementById('ov-proj-status').innerHTML = `
    <div style="display:flex;justify-content:space-between;font-size:12px;"><span style="color:var(--text-muted)">Live / Selesai</span><span style="color:var(--green)">${live} project</span></div>
    <div style="display:flex;justify-content:space-between;font-size:12px;"><span style="color:var(--text-muted)">In Progress</span><span style="color:var(--accent2)">${wip} project</span></div>
  `;
  const c = state.contact;
  document.getElementById('ov-contact-info').innerHTML = `
    <div><span style="color:var(--text-dim);display:inline-block;width:120px;">Email Utama</span> ${c.email||'—'}</div>
    <div><span style="color:var(--text-dim);display:inline-block;width:120px;">WhatsApp</span> ${c.wa||'—'}</div>
    <div><span style="color:var(--text-dim);display:inline-block;width:120px;">Lokasi</span> ${c.location||'—'}</div>
    <div><span style="color:var(--text-dim);display:inline-block;width:120px;">Sosmed Aktif</span> ${state.social.filter(s=>s.enabled&&s.url).map(s=>s.platform).join(', ')||'—'}</div>
  `;
}

// ─── SKILLS ───
function renderSkills() {
  const cats = ['Semua', ...new Set(state.skills.map(s => s.cat))];
  const tabs = document.getElementById('skill-tabs');
  tabs.innerHTML = cats.map(c =>
    `<div class="tab ${c===currentSkillCat?'active':''}" onclick="filterSkills('${c}')">${c}</div>`
  ).join('');

  const filtered = currentSkillCat === 'Semua'
    ? state.skills
    : state.skills.filter(s => s.cat === currentSkillCat);

  const list = document.getElementById('skills-list');
  if (filtered.length === 0) {
    list.innerHTML = `<div style="padding:32px;text-align:center;color:var(--text-dim);font-size:12px;">Belum ada skill di kategori ini.</div>`;
    return;
  }
  list.innerHTML = filtered.map((s, localIdx) => {
    const globalIdx = state.skills.indexOf(s);
    return `<div class="skill-item">
      <div class="skill-item-drag">⋮⋮</div>
      <div class="skill-item-body">
        <span class="skill-pill ${s.highlight?'hl':''}">${s.name}</span>
        <span class="skill-cat-badge">${s.cat}</span>
        ${s.highlight ? '<span style="font-size:10px;color:var(--accent);letter-spacing:0.5px;">★ Highlight</span>' : ''}
      </div>
      <div class="skill-item-actions">
        <button class="btn btn-sm btn-ghost" onclick="editSkill(${globalIdx})">Edit</button>
        <button class="btn btn-sm btn-danger" onclick="promptDelete('skill',${globalIdx},'${s.name}')">Hapus</button>
      </div>
    </div>`;
  }).join('');
  updateBadges();
}

function filterSkills(cat) {
  currentSkillCat = cat;
  renderSkills();
}

function openSkillModal(idx=-1) {
  document.getElementById('sk-index').value = idx;
  if (idx >= 0) {
    const s = state.skills[idx];
    document.getElementById('sk-name').value = s.name;
    document.getElementById('sk-cat').value = s.cat;
    document.getElementById('sk-highlight').value = String(s.highlight);
    document.getElementById('skill-modal-title').textContent = 'Edit Skill';
  } else {
    document.getElementById('sk-name').value = '';
    document.getElementById('sk-cat').value = 'Frontend';
    document.getElementById('sk-highlight').value = 'false';
    document.getElementById('skill-modal-title').textContent = 'Tambah Skill';
  }
  openModal('skill-modal');
}
function editSkill(idx) { openSkillModal(idx); }

function saveSkill() {
  const name = document.getElementById('sk-name').value.trim();
  if (!name) { showToast('Nama skill tidak boleh kosong!', 'error'); return; }
  const skill = {
    name,
    cat: document.getElementById('sk-cat').value,
    highlight: document.getElementById('sk-highlight').value === 'true'
  };
  const idx = parseInt(document.getElementById('sk-index').value);
  if (idx >= 0) { state.skills[idx] = skill; showToast('Skill berhasil diperbarui!'); }
  else { state.skills.push(skill); showToast('Skill berhasil ditambahkan!'); }
  closeModal('skill-modal');
  renderSkills();
  markUnsaved();
}

// ─── PROJECTS ───
function renderProjects() {
  const list = document.getElementById('projects-list');
  if (state.projects.length === 0) {
    list.innerHTML = `<div style="padding:32px;text-align:center;color:var(--text-dim);font-size:12px;">Belum ada project.</div>`;
    return;
  }
  list.innerHTML = state.projects.map((p, i) => `
    <div class="proj-item">
      <div class="proj-num">${String(i+1).padStart(2,'0')}</div>
      <div class="proj-info">
        <div class="proj-title-text">${p.title}</div>
        <div class="proj-desc-text">${p.desc}</div>
      </div>
      <div class="stack-chips">${p.stack.map(t=>`<span class="chip cyan">${t}</span>`).join('')}</div>
      <div><span class="status-badge ${p.status}">${p.status==='live'?'● Live':'◌ WIP'}</span></div>
      <div class="proj-actions">
        <button class="btn btn-sm btn-ghost" onclick="editProject(${i})">Edit</button>
        <button class="btn btn-sm btn-danger" onclick="promptDelete('project',${i},'${p.title.replace(/'/g,"\\'")}')">Hapus</button>
      </div>
    </div>
  `).join('');
  updateBadges();
}

function openProjectModal(idx=-1) {
  document.getElementById('pj-index').value = idx;
  if (idx >= 0) {
    const p = state.projects[idx];
    document.getElementById('pj-title').value = p.title;
    document.getElementById('pj-desc').value = p.desc;
    document.getElementById('pj-stack').value = p.stack.join(', ');
    document.getElementById('pj-url').value = p.url||'';
    document.getElementById('pj-status').value = p.status;
    document.getElementById('proj-modal-title').textContent = 'Edit Project';
  } else {
    document.getElementById('pj-title').value = '';
    document.getElementById('pj-desc').value = '';
    document.getElementById('pj-stack').value = '';
    document.getElementById('pj-url').value = '';
    document.getElementById('pj-status').value = 'live';
    document.getElementById('proj-modal-title').textContent = 'Tambah Project';
  }
  openModal('project-modal');
}
function editProject(idx) { openProjectModal(idx); }

function saveProject() {
  const title = document.getElementById('pj-title').value.trim();
  const desc = document.getElementById('pj-desc').value.trim();
  if (!title) { showToast('Judul project tidak boleh kosong!', 'error'); return; }
  const stackRaw = document.getElementById('pj-stack').value;
  const stack = stackRaw.split(',').map(s=>s.trim()).filter(Boolean);
  const proj = {
    title, desc, stack,
    url: document.getElementById('pj-url').value.trim(),
    status: document.getElementById('pj-status').value
  };
  const idx = parseInt(document.getElementById('pj-index').value);
  if (idx >= 0) { state.projects[idx] = proj; showToast('Project berhasil diperbarui!'); }
  else { state.projects.push(proj); showToast('Project berhasil ditambahkan!'); }
  closeModal('project-modal');
  renderProjects();
  markUnsaved();
}

// ─── CONTACT ───
function renderContact() {
  const c = state.contact;
  document.getElementById('c-email').value = c.email||'';
  document.getElementById('c-email2').value = c.email2||'';
  document.getElementById('c-wa').value = c.wa||'';
  document.getElementById('c-loc').value = c.location||'';

  const list = document.getElementById('social-list');
  list.innerHTML = state.social.map((s, i) => `
    <div class="social-item">
      <div class="social-platform">${s.platform}</div>
      <input class="social-url" type="text" value="${s.url}" placeholder="https://..." oninput="state.social[${i}].url=this.value;markUnsaved()">
      <div class="social-enabled">
        <div class="toggle ${s.enabled?'on':''}" onclick="toggleSocial(${i}, this)"></div>
      </div>
    </div>
  `).join('');
}

function toggleSocial(idx, el) {
  state.social[idx].enabled = !state.social[idx].enabled;
  el.classList.toggle('on');
  markUnsaved();
}

function saveContact() {
  state.contact.email = document.getElementById('c-email').value.trim();
  state.contact.email2 = document.getElementById('c-email2').value.trim();
  state.contact.wa = document.getElementById('c-wa').value.trim();
  state.contact.location = document.getElementById('c-loc').value.trim();
  showToast('Kontak berhasil disimpan!');
  markSaved();
}

function saveSocial() {
  showToast('Sosmed berhasil disimpan!');
  markSaved();
}

// ─── DELETE ───
let deletePending = null;
function promptDelete(type, idx, name) {
  deletePending = { type, idx };
  document.getElementById('delete-name').textContent = name;
  openModal('delete-modal');
}
function confirmDelete() {
  if (!deletePending) return;
  const { type, idx } = deletePending;
  if (type === 'skill') { state.skills.splice(idx, 1); renderSkills(); showToast('Skill dihapus.'); }
  if (type === 'project') { state.projects.splice(idx, 1); renderProjects(); showToast('Project dihapus.'); }
  deletePending = null;
  closeModal('delete-modal');
  markUnsaved();
}

// ─── MODAL ───
function openModal(id) { document.getElementById(id).classList.add('open'); }
function closeModal(id) { document.getElementById(id).classList.remove('open'); }
document.querySelectorAll('.modal-overlay').forEach(m => {
  m.addEventListener('click', e => { if (e.target === m) m.classList.remove('open'); });
});

// ─── TOAST ───
function showToast(msg, type='success') {
  const t = document.getElementById('toast');
  const icon = document.getElementById('toast-icon');
  t.className = 'toast ' + type;
  document.getElementById('toast-msg').textContent = msg;
  icon.textContent = type === 'error' ? '✕' : '✓';
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 3000);
}

// ─── UNSAVED ───
function markUnsaved() {
  document.getElementById('unsaved-indicator').style.display = 'inline-flex';
}
function markSaved() {
  document.getElementById('unsaved-indicator').style.display = 'none';
}

// ─── ENTER on login ───
document.getElementById('login-pass').addEventListener('keydown', e => {
  if (e.key === 'Enter') doLogin();
});
</script>
</body>
</html>
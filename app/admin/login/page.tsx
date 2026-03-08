export default function AdminLoginPage() {
  return (
    <div className="admin-login-root">
      <div className="admin-login-card">
        <header className="admin-login-header">
          <h1>
            ADMIN<span>.</span>
          </h1>
          <p>Portfolio CMS - Restricted Access</p>
        </header>
        <div className="admin-login-body">
          <label>
            Username
            <input type="text" placeholder="admin" autoComplete="off" />
          </label>
          <label>
            Password
            <input type="password" placeholder="••••••••" />
          </label>
          <button type="button">Masuk →</button>
          <small>demo: admin / admin123</small>
          <a href="/admin">Masuk langsung ke dashboard</a>
        </div>
      </div>
    </div>
  );
}

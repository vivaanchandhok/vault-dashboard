require('dotenv').config();
const express = require('express');
const session = require('express-session');
const axios = require('axios');
const fs = require('fs');
const path = require('path');

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(session({
  secret: process.env.SESSION_SECRET || 'vaultsecret',
  resave: false,
  saveUninitialized: false,
  cookie: { secure: false, maxAge: 86400000 }
}));

// Store settings in a simple JSON file
const SETTINGS_FILE = path.join(__dirname, 'settings.json');
function getSettings() {
  if (!fs.existsSync(SETTINGS_FILE)) {
    fs.writeFileSync(SETTINGS_FILE, JSON.stringify({ backupLink: 'https://discord.gg/example', memberCount: 1500 }));
  }
  return JSON.parse(fs.readFileSync(SETTINGS_FILE));
}
function saveSettings(data) {
  fs.writeFileSync(SETTINGS_FILE, JSON.stringify(data, null, 2));
}

const DISCORD_CLIENT_ID = process.env.DISCORD_CLIENT_ID;
const DISCORD_CLIENT_SECRET = process.env.DISCORD_CLIENT_SECRET;
const DISCORD_BOT_TOKEN = process.env.DISCORD_BOT_TOKEN;
const DISCORD_GUILD_ID = process.env.DISCORD_GUILD_ID;
const DISCORD_VERIFIED_ROLE_ID = process.env.DISCORD_VERIFIED_ROLE_ID;
const BASE_URL = process.env.BASE_URL || 'http://localhost:3000';
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'changeme123';
const REDIRECT_URI = `${BASE_URL}/callback`;

// ─── VERIFY PAGE ─────────────────────────────────────────────────────────────
app.get('/verify', (req, res) => {
  const settings = getSettings();
  res.send(`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>V Shop — Verify</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body {
      background: #0f0f0f;
      color: #fff;
      font-family: 'Segoe UI', sans-serif;
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .card {
      background: #1a1a1a;
      border: 1px solid #2a2a2a;
      border-radius: 16px;
      padding: 40px;
      max-width: 440px;
      width: 90%;
      text-align: center;
      box-shadow: 0 8px 32px rgba(0,0,0,0.4);
    }
    .logo {
      width: 80px;
      height: 80px;
      background: #5865F2;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      margin: 0 auto 20px;
      font-size: 32px;
    }
    h1 { font-size: 24px; margin-bottom: 8px; }
    .subtitle { color: #888; font-size: 14px; margin-bottom: 24px; }
    .stats {
      display: flex;
      justify-content: center;
      gap: 32px;
      margin-bottom: 28px;
      padding: 16px;
      background: #111;
      border-radius: 10px;
    }
    .stat-label { color: #888; font-size: 12px; margin-bottom: 4px; }
    .stat-value { font-size: 20px; font-weight: bold; color: #57F287; }
    .btn {
      display: inline-flex;
      align-items: center;
      gap: 10px;
      padding: 14px 28px;
      border-radius: 10px;
      font-size: 16px;
      font-weight: 600;
      text-decoration: none;
      cursor: pointer;
      border: none;
      transition: opacity 0.2s;
      width: 100%;
      justify-content: center;
    }
    .btn:hover { opacity: 0.85; }
    .btn-discord { background: #5865F2; color: #fff; margin-bottom: 12px; }
    .btn-backup { background: #2a2a2a; color: #fff; border: 1px solid #3a3a3a; font-size: 14px; padding: 10px; }
    .footer { color: #555; font-size: 12px; margin-top: 20px; }
  </style>
</head>
<body>
  <div class="card">
    <div class="logo">🔐</div>
    <h1>V Shop Verification</h1>
    <p class="subtitle">Verify with Discord to access the server</p>
    <div class="stats">
      <div>
        <div class="stat-label">👥 Members</div>
        <div class="stat-value">${settings.memberCount.toLocaleString()}</div>
      </div>
      <div>
        <div class="stat-label">🌐 Server</div>
        <div class="stat-value">V Shop</div>
      </div>
    </div>
    <a class="btn btn-discord" href="/auth">
      <svg width="20" height="20" viewBox="0 0 127.14 96.36" fill="white"><path d="M107.7,8.07A105.15,105.15,0,0,0,81.47,0a72.06,72.06,0,0,0-3.36,6.83A97.68,97.68,0,0,0,49,6.83,72.37,72.37,0,0,0,45.64,0,105.89,105.89,0,0,0,19.39,8.09C2.79,32.65-1.71,56.6.54,80.21h0A105.73,105.73,0,0,0,32.71,96.36,77.7,77.7,0,0,0,39.6,85.25a68.42,68.42,0,0,1-10.85-5.18c.91-.66,1.8-1.34,2.66-2a75.57,75.57,0,0,0,64.32,0c.87.71,1.76,1.39,2.66,2a68.68,68.68,0,0,1-10.87,5.19,77,77,0,0,0,6.89,11.1A105.25,105.25,0,0,0,126.6,80.22h0C129.24,52.84,122.09,29.11,107.7,8.07ZM42.45,65.69C36.18,65.69,31,60,31,53s5-12.74,11.43-12.74S54,46,53.89,53,48.84,65.69,42.45,65.69Zm42.24,0C78.41,65.69,73.25,60,73.25,53s5-12.74,11.44-12.74S96.23,46,96.12,53,91.08,65.69,84.69,65.69Z"/></svg>
      Verify with Discord
    </a>
    ${settings.backupLink ? `<a class="btn btn-backup" href="${settings.backupLink}" target="_blank">🔗 Join Backup Server</a>` : ''}
    <p class="footer">V Shop • Secure Verification</p>
  </div>
</body>
</html>`);
});

// ─── OAUTH FLOW ───────────────────────────────────────────────────────────────
app.get('/auth', (req, res) => {
  const params = new URLSearchParams({
    client_id: DISCORD_CLIENT_ID,
    redirect_uri: REDIRECT_URI,
    response_type: 'code',
    scope: 'identify guilds.join',
  });
  res.redirect(`https://discord.com/api/oauth2/authorize?${params}`);
});

app.get('/callback', async (req, res) => {
  const { code } = req.query;
  if (!code) return res.redirect('/verify?error=no_code');

  try {
    // Exchange code for token
    const tokenRes = await axios.post('https://discord.com/api/oauth2/token', new URLSearchParams({
      client_id: DISCORD_CLIENT_ID,
      client_secret: DISCORD_CLIENT_SECRET,
      grant_type: 'authorization_code',
      code,
      redirect_uri: REDIRECT_URI,
    }), { headers: { 'Content-Type': 'application/x-www-form-urlencoded' } });

    const { access_token } = tokenRes.data;

    // Get user info
    const userRes = await axios.get('https://discord.com/api/users/@me', {
      headers: { Authorization: `Bearer ${access_token}` },
    });
    const user = userRes.data;

    // Add to guild
    await axios.put(
      `https://discord.com/api/guilds/${DISCORD_GUILD_ID}/members/${user.id}`,
      { access_token, roles: DISCORD_VERIFIED_ROLE_ID ? [DISCORD_VERIFIED_ROLE_ID] : [] },
      { headers: { Authorization: `Bot ${DISCORD_BOT_TOKEN}`, 'Content-Type': 'application/json' } }
    ).catch(() => {
      // User may already be in server, try just adding the role
      if (DISCORD_VERIFIED_ROLE_ID) {
        return axios.put(
          `https://discord.com/api/guilds/${DISCORD_GUILD_ID}/members/${user.id}/roles/${DISCORD_VERIFIED_ROLE_ID}`,
          {},
          { headers: { Authorization: `Bot ${DISCORD_BOT_TOKEN}` } }
        );
      }
    });

    const settings = getSettings();
    res.send(`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>V Shop — Verified!</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { background: #0f0f0f; color: #fff; font-family: 'Segoe UI', sans-serif; min-height: 100vh; display: flex; align-items: center; justify-content: center; }
    .card { background: #1a1a1a; border: 1px solid #2a2a2a; border-radius: 16px; padding: 40px; max-width: 440px; width: 90%; text-align: center; }
    .icon { font-size: 64px; margin-bottom: 16px; }
    h1 { font-size: 24px; margin-bottom: 8px; color: #57F287; }
    p { color: #888; margin-bottom: 24px; }
    .btn { display: inline-block; padding: 12px 24px; background: #5865F2; color: #fff; border-radius: 8px; text-decoration: none; font-weight: 600; }
  </style>
</head>
<body>
  <div class="card">
    <div class="icon">✅</div>
    <h1>You're Verified!</h1>
    <p>Welcome, <strong>${user.username}</strong>! You now have access to V Shop.</p>
    ${settings.backupLink ? `<a class="btn" href="${settings.backupLink}" target="_blank">Join the Server →</a>` : '<p style="color:#57F287">Head back to Discord!</p>'}
  </div>
</body>
</html>`);
  } catch (err) {
    console.error('OAuth error:', err.response?.data || err.message);
    res.redirect('/verify?error=failed');
  }
});

// ─── ADMIN PANEL ──────────────────────────────────────────────────────────────
app.get('/admin', (req, res) => {
  if (!req.session.admin) {
    return res.send(`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Admin Login</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { background: #0f0f0f; color: #fff; font-family: 'Segoe UI', sans-serif; min-height: 100vh; display: flex; align-items: center; justify-content: center; }
    .card { background: #1a1a1a; border: 1px solid #2a2a2a; border-radius: 16px; padding: 40px; max-width: 380px; width: 90%; }
    h1 { font-size: 20px; margin-bottom: 24px; text-align: center; }
    input { width: 100%; padding: 12px; background: #111; border: 1px solid #333; border-radius: 8px; color: #fff; font-size: 14px; margin-bottom: 16px; }
    button { width: 100%; padding: 12px; background: #5865F2; color: #fff; border: none; border-radius: 8px; font-size: 16px; font-weight: 600; cursor: pointer; }
    .error { color: #ED4245; font-size: 13px; margin-bottom: 12px; text-align: center; }
  </style>
</head>
<body>
  <div class="card">
    <h1>🔐 Admin Login</h1>
    ${req.query.error ? '<p class="error">Wrong password</p>' : ''}
    <form method="POST" action="/admin/login">
      <input type="password" name="password" placeholder="Admin password" autofocus />
      <button type="submit">Login</button>
    </form>
  </div>
</body>
</html>`);
  }

  const settings = getSettings();
  res.send(`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>V Shop Admin</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { background: #0f0f0f; color: #fff; font-family: 'Segoe UI', sans-serif; min-height: 100vh; display: flex; align-items: center; justify-content: center; }
    .card { background: #1a1a1a; border: 1px solid #2a2a2a; border-radius: 16px; padding: 40px; max-width: 480px; width: 90%; }
    h1 { font-size: 22px; margin-bottom: 8px; }
    .subtitle { color: #888; font-size: 13px; margin-bottom: 28px; }
    label { display: block; font-size: 13px; color: #aaa; margin-bottom: 6px; }
    input { width: 100%; padding: 12px; background: #111; border: 1px solid #333; border-radius: 8px; color: #fff; font-size: 14px; margin-bottom: 20px; }
    input:focus { outline: none; border-color: #5865F2; }
    button { width: 100%; padding: 13px; background: #57F287; color: #000; border: none; border-radius: 8px; font-size: 16px; font-weight: 700; cursor: pointer; margin-bottom: 12px; }
    button:hover { opacity: 0.9; }
    .preview-link { display: block; text-align: center; color: #5865F2; text-decoration: none; font-size: 13px; }
    .success { background: #1a3a1a; border: 1px solid #57F287; color: #57F287; padding: 10px; border-radius: 8px; text-align: center; font-size: 13px; margin-bottom: 16px; }
  </style>
</head>
<body>
  <div class="card">
    <h1>⚙️ V Shop Admin</h1>
    <p class="subtitle">Update your verification page settings</p>
    ${req.query.saved ? '<div class="success">✅ Settings saved successfully!</div>' : ''}
    <form method="POST" action="/admin/save">
      <label>Backup Server Link</label>
      <input type="text" name="backupLink" value="${settings.backupLink || ''}" placeholder="https://discord.gg/yourlink" />
      <label>Member Count (shown on verify page)</label>
      <input type="number" name="memberCount" value="${settings.memberCount || 0}" placeholder="1500" />
      <button type="submit">💾 Save Settings</button>
    </form>
    <a class="preview-link" href="/verify" target="_blank">👁️ Preview verify page →</a>
  </div>
</body>
</html>`);
});

app.post('/admin/login', (req, res) => {
  if (req.body.password === ADMIN_PASSWORD) {
    req.session.admin = true;
    res.redirect('/admin');
  } else {
    res.redirect('/admin?error=1');
  }
});

app.post('/admin/save', (req, res) => {
  if (!req.session.admin) return res.redirect('/admin');
  saveSettings({
    backupLink: req.body.backupLink || '',
    memberCount: parseInt(req.body.memberCount) || 0,
  });
  res.redirect('/admin?saved=1');
});

app.get('/admin/logout', (req, res) => {
  req.session.destroy();
  res.redirect('/admin');
});

app.get('/', (req, res) => res.redirect('/verify'));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`✅ Vault Dashboard running on port ${PORT}`));

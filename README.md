# 🔐 Vault Dashboard — V Shop

A simple verification web app with OAuth2 and an admin panel.

---

## How it works

1. User goes to `/verify`
2. Clicks **Verify with Discord**
3. Logs in with Discord OAuth
4. Gets added to your server with the verified role automatically
5. Sees the backup server link

---

## Setup on Render (Free)

### 1. Push to GitHub
Create a new GitHub repo and push this folder to it.

### 2. Create a Render Web Service
- Go to [render.com](https://render.com) and sign up
- Click **New → Web Service**
- Connect your GitHub repo
- Build command: `npm install`
- Start command: `npm start`

### 3. Set Environment Variables on Render
Add these in the Render dashboard under **Environment**:

| Variable | Value |
|---|---|
| `DISCORD_CLIENT_ID` | Your bot's Client ID |
| `DISCORD_CLIENT_SECRET` | From OAuth2 page in Dev Portal |
| `DISCORD_BOT_TOKEN` | Your bot token |
| `DISCORD_GUILD_ID` | Your server ID |
| `DISCORD_VERIFIED_ROLE_ID` | Role ID to give on verify |
| `ADMIN_PASSWORD` | Password for your admin panel |
| `SESSION_SECRET` | Any random string |
| `BASE_URL` | Your Render URL e.g. `https://vault-dashboard.onrender.com` |

### 4. Set up Discord OAuth2 Redirect
- Go to [Discord Developer Portal](https://discord.com/developers/applications)
- Click your app → **OAuth2**
- Under **Redirects** add: `https://your-app.onrender.com/callback`
- Save changes

### 5. Done!
- Verify page: `https://your-app.onrender.com/verify`
- Admin panel: `https://your-app.onrender.com/admin`

---

## Admin Panel
Go to `/admin`, enter your password, and you can update:
- **Backup server link** — shown as a button on the verify page
- **Member count** — the number displayed on the verify page

Changes apply instantly without restarting.

---

## Pages
- `/verify` — The public verification page
- `/auth` — Starts the OAuth flow
- `/callback` — OAuth callback (set this in Discord Dev Portal)
- `/admin` — Admin panel (password protected)

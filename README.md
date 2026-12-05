# ISPConfig Mail Dashboard

A full-stack dashboard for monitoring a Postfix mail server (ISPConfig) from its `/var/log/mail.log`.
I built it to run on **4 production mail servers**, so I could see bounces, deferrals, spam blocks and blacklist status without grepping logs by hand.

**Stack:** Node.js (Express) · SQLite · React (Vite) · PM2 · Nginx

![Dashboard](docs/screenshots/dashboard.png)

## Features
- **Live overview:** sent, delivered, bounced and deferred mail, active queue, and invalid addresses
- **Per-provider breakdown:** Gmail, Yahoo, Outlook and others, so you can see who is rejecting your mail
- **Spam monitoring:** domains marking you as spam, and incoming spam blocked
- **Message trace:** follow one message by queue ID, sender or recipient
- **Reputation check:** looks up the server IP on 24 DNS blacklists (Spamhaus, Barracuda, SpamCop, UCEPROTECT…)
- **Domain auth check:** SPF, DKIM, DMARC, MX and NS for your sending domains
- **Postfix blocklist manager:** block a bad domain or address from the UI (`/etc/postfix/blocked_transports`)
- **Time ranges:** last hour, today, 24h, 3 days, 7 days, 30 days, all

| Daily sender volume | Gmail bounces | Blocklist manager |
|---|---|---|
| ![Sender volume](docs/screenshots/sender-volume.png) | ![Gmail bounces](docs/screenshots/gmail-bounces.png) | ![Blocked targets](docs/screenshots/blocked-targets.png) |

*Screenshots use demo mode. All data is fake.*

## How it works
1. A parser tails `/var/log/mail.log` and stores each delivery attempt in SQLite (one row per recipient).
2. The Express API runs indexed SQL queries for the selected time range.
3. The React UI shows the results and refreshes every 5 minutes.

## Try it locally (demo mode, no mail server needed)
```bash
git clone https://github.com/AbdullahbinAmin/mail_server_dashboard.git
cd mail_server_dashboard

cd server && npm install && DEMO_MODE=true node index.js   # API on http://127.0.0.1:3001
# second terminal
cd client && npm install && npm run dev                    # UI on http://127.0.0.1:5173
```

## Deploy on a mail server
Use one repository for all servers: clone it on each server, and `git pull` to update. Each server reads its own `mail.log`.

```bash
git clone https://github.com/AbdullahbinAmin/mail_server_dashboard.git
cd mail_server_dashboard
cd server && npm ci
cd ../client && npm ci && npm run build

cd ../server
sudo npm install -g pm2
pm2 start index.js --name mail-dashboard-api
pm2 save && pm2 startup
```

The UI is served by the API from `client/dist`.

### Secure access (important: mail logs contain personal data)
By default the API listens on **127.0.0.1 only**. Pick one option:

**Option A (recommended): Nginx + HTTPS in front**
```nginx
server {
    listen 443 ssl;
    server_name mail-dashboard.example.com;
    # ssl_certificate ... (Let's Encrypt)
    auth_basic "Mail Dashboard";
    auth_basic_user_file /etc/nginx/.htpasswd;
    location / { proxy_pass http://127.0.0.1:3001; }
}
```

**Option B: built-in login**
```bash
HOST=0.0.0.0 DASHBOARD_USER=admin DASHBOARD_PASSWORD='a-long-random-password' pm2 start index.js --name mail-dashboard-api
```
The server **refuses to start** on a public interface without a login.

### Configuration
| Variable | Default | Purpose |
|---|---|---|
| `HOST` | `127.0.0.1` | Interface to listen on |
| `PORT` | `3001` | API/UI port |
| `DASHBOARD_USER` / `DASHBOARD_PASSWORD` | not set | Enables HTTP Basic Auth |
| `DEMO_MODE` | not set | `true` = sample data, no mail log needed |

The blocklist manager runs `sudo postmap` and `sudo postfix reload`. Allow only those two commands in sudoers for the dashboard user.

## Security and performance notes
- Input validation: the blocklist only accepts a valid domain or email (no injection into the Postfix map); IP and domain checks are validated.
- CORS is limited to the local dev server.
- SQLite runs in WAL mode with composite indexes on `(status, date)`, `(is_invalid, date)` and `(is_spam, date)`; time filters use index-friendly date ranges.
- Chart data comes from one grouped query with real per-provider counts.

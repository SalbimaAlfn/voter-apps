# Campus Voting App: Planning Summary

Summary of the planning conversation, 28 November 2026

## 1. Starting idea and first questions

The goal is a voting app for a real campus chief election, deployed on your own server. The first questions were whether others can access it, how secure it is, and how heavy it is for a laptop.

- **Access:** By default only people on the same Wi-Fi/LAN can reach it. For wider access you can use a Cloudflare Tunnel (free, no router ports, works even behind CGNAT), a cheap VPS, or LAN-only.
- **Load:** A voting app is very light, and a laptop can handle it as long as it stays on, plugged in, awake, and online.
- **Security basics:** One-time voter tokens, one person one vote, anonymity (keep "who voted" separate from "what they chose"), HTTPS, rate limiting, protection against SQL injection, a separate admin login, backups, and a trial run.
- **Legitimacy:** Get approval from the election committee and let them oversee the results, because whoever runs the server can technically access the database.

## 2. Scale and domain

About 500 voters are expected, and you want your own domain.

- **Domain:** Possible through registrars such as Niagahoster, Rumahweb, Namecheap, or Cloudflare Registrar. A `.com` costs roughly $10-12 a year, and `.my.id` is cheaper (check current prices).
- **Connection options:** Laptop plus Cloudflare Tunnel, or a VPS with a DNS A record and Nginx/Caddy for HTTPS.
- **Tips:** Ask campus IT for an official subdomain, keep the domain and server a few weeks after the election, and load test before election day.

## 3. Short event (1-2 days)

A laptop is acceptable for such a short event.

- **Voters on campus:** They can use the laptop's LAN IP, but campus Wi-Fi often isolates devices, so test early or use your own router or hotspot.
- **Voters off campus:** Use the Cloudflare Tunnel with your domain.
- **Laptop checklist:** Plug in, disable sleep and automatic updates, auto-start the app (for example with PM2), use a stable connection, back up the database every few hours, and run a full trial a day before.

## 4. Use case diagrams (three versions)

- **Version 1:** Two actors. The voter logs in, views candidates, casts a vote, and sees a confirmation. The admin manages candidates, generates tokens, opens or closes voting, views results, and exports backup and log.
- **Version 2 (your flow):** The voter logs in with email, receives a token by email, enters the token, views candidates, and votes. The admin does backup database, open/close voting, show dashboard and result, and export backup and log.
- **Version 3 (extra ideas added):** "Check eligible email" for the voter. For the admin, "Login as admin", "Manage candidates", "Manage eligible emails", and a split between "Show turnout dashboard" and "Show final result" (the winner appears only after closing).
- **Design points raised:** Restrict who can get a token, random tokens with hashing and expiry, anonymity, email sending limits, the overlap between backup and export, and showing only turnout during voting.

## 5. Tokens by Gmail

Each eligible email gets its own token, sent through Gmail.

- **Option A:** Send all tokens before voting opens. This is simpler and has no load spike on election day, but tokens sit in inboxes for a while.
- **Option B:** Send the token when the voter logs in. It is fresher and easy to expire, but it adds delay at the busiest time.
- **Recommendation:** Option A.
- **Gmail:** A free account allows roughly 500 emails a day, which is right at the limit, so send in batches or use a Workspace or campus account. Use an App Password with SMTP, test deliverability and spam folders, or use Brevo, Resend, or Mailgun if needed.
- **Token rules:** Random, stored only as a hash, marked used after voting, with a replacement option for lost tokens.

## 6. Hosting hardware and Docker

- **Old PC:** Core 2 Duo, 4GB RAM, 500GB HDD, no video output. It could technically run the app, but installing the OS without a display is hard, the HDD is a failure risk, and there is no battery for power cuts.
- **Better PC:** A mid-to-high-end PC with 16GB RAM is much better. A UPS would help because desktops have no battery.
- **WSL vs Docker:** WSL on the laptop is fine for development but less dependable as a server. Docker on the dedicated PC is better for the real election. Docker Desktop on Windows already uses WSL2 underneath.
- **Windows plan (8 steps):**
  1. Prepare Windows (updates, BIOS virtualization, no sleep, Ethernet).
  2. Install WSL2 and Docker Desktop.
  3. Set auto-login and container restart policies.
  4. Write the docker-compose project (app, MySQL with a volume, cloudflared).
  5. Connect the domain with a Cloudflare Tunnel.
  6. Automate backups with Task Scheduler and mysqldump.
  7. Do a full dry run.
  8. Monitor on election day.

## 7. Where to build

Build on the main PC and use the secondary PC as the mini server.

- **Deploy:** Copy the project with Git or USB (without `.env` and `node_modules`), create a new `.env` on the secondary PC, and run `docker compose up -d --build`.
- **Rules:** Keep separate databases for test and real data, deploy early to find surprises, freeze the code once voting starts, and plan remote admin access (Remote Desktop or Tailscale).
- **Coding on the secondary PC:** Not advised (no safe test copy, single point of failure, mixed test and real data). A simple copy-the-folder approach is the alternative.

## 8. Deployment architecture diagram

The diagram shows the main PC (development), the project copied to the secondary Windows PC, and Docker Desktop with three containers (`cloudflared`, the voting app with voter and admin modules, MySQL). Voters and admin reach it via Cloudflare, Gmail SMTP sends tokens, and a scheduled backup goes to a USB drive or cloud.

## 9. Load balancer

Not needed: one server, tiny load, and Cloudflare already sits in front. More important are connection pooling, indexes on token and email columns, protection against double voting, rate limiting, a load test of 100-200 simultaneous voters, and a standby host.

## 10. Database (built and tested)

- **Files:** `schema.sql` (the real schema) and `seed_dev.sql` (fake data for the main PC only).
- **Tables:** `elections` (draft, open, closed), `admins`, `candidates`, `voters` (eligible emails and hashed tokens), `votes` (anonymous, with no voter ID and no timestamp), and `audit_logs`.
- **Views:** `v_turnout` is always visible, and `v_results` returns rows only after the election is closed.
- **`cast_vote` procedure:** Records a vote in one transaction and rejects wrong tokens, already-used tokens, expired tokens, closed elections, and invalid candidates.
- **Triggers:** Votes can never be edited or deleted.
- **Optional:** A least-privilege `vote_app` database user.
- **Tests on MySQL 8:** Double votes and wrong tokens were rejected, results stayed hidden until closing, votes were immutable, and 10 simultaneous requests with one token counted only once.
- **Notes:** Times are in UTC, the app generates vote IDs as UUID v4, and tokens are stored as SHA-256 hashes.

## 11. Rent hosting or local laptop

For a few days, rent a small VPS for the election and keep the secondary PC with the same Docker project as a standby. Check current prices and choose a reputable provider and region. The server needs a firewall, SSH keys, and only ports 80 and 443 open. With no budget, use the secondary PC plus UPS and tunnel, with the laptop as the standby. Local hosting is free and fully under your control, but it carries power and network risks.

## 12. Application workflow (latest discussion)

The proposed workflow has five phases.

1. **Setup (admin):** Create the election, add candidates, import eligible emails, and test with fake data.
2. **Send tokens (admin):** Generate and hash tokens, send by Gmail in batches, and resend failures.
3. **Voting (voter):** One form for email and token, validation, pick a candidate, confirm, and an on-screen confirmation.
   - Wrong token: after 5 failed tries, lock that email for 15 minutes.
   - Already voted: show a message and block a second vote.
   - Election not open: show the status.
   - Lost token: the voter asks the admin for a resend, which invalidates the old token.
   - During voting the admin sees turnout only.
4. **Close and results (admin):** Close the election, view results (ideally with the committee present), and export results, logs, and a final backup.
5. **After the election:** Keep the backup through the dispute period, then delete tokens, emails, and the server.

Two changes from the earlier diagram: login and token entry are merged into one form, and there is no confirmation email, so nothing links a person to a vote.

## Open points

- Feedback on the proposed workflow.
- Confirm sending all tokens in advance (option A) or on login (option B).
- Decide whether to keep both "Backup database" and "Export backup & log".
- Choose the final host: VPS, or the secondary PC with a UPS.
- Next build steps: app pages and API routes, the `docker-compose.yml`, and a VPS security checklist.

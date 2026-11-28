# Task Queue

Status: documentation only. No app code, database, or tests exist yet.

## Phase 0 - Decisions (done)

- [x] Node + Express + EJS, MySQL 8, Docker.
- [x] On-demand token flow: email, then token, then candidate, then confirmation.
- [x] No separate eligibility-check page. Generic send response.
- [x] Campus or Workspace SMTP. Quota still to confirm.
- [x] Primary host deferred. App stays host agnostic.
- [x] Defaults: tie goes to committee, close is final, token expires in 30 minutes, retention 7 days, one export package.

## Phase 1 - Data layer

- [ ] Recreate `schema.sql` from the planning note: elections, admins, candidates, voters, votes, audit_logs.
- [ ] Add token hash, expiry, used flag, resend rotation, failed attempts and lock time to voters.
- [ ] Keep votes anonymous: no voter ID, no timestamp, UUID v4 from the app.
- [ ] Add `v_turnout` (always) and `v_results` (rows only after close).
- [ ] Add `cast_vote` procedure: one transaction, reject wrong, used, expired token, closed election and invalid candidate.
- [ ] Add triggers that block vote edits and deletes.
- [ ] Add least-privilege `vote_app` database user.
- [ ] Write `seed_dev.sql` with fake data for local use only.
- [ ] Run the MySQL 8 tests: double vote, wrong token, used token, expired token, closed election, invalid candidate, hidden results, immutable votes, 10 concurrent requests with one token counted once.

## Phase 2 - Backend

- [ ] Token request endpoint with silent eligibility check and generic response.
- [ ] Short-lived session after token validation. Guard Candidates and Vote routes. Never store ballot choice in session.
- [ ] Vote endpoint calling `cast_vote`, on-screen confirmation only.
- [ ] Rate limits: token requests per email and per IP, 5 failed entries lock email 15 minutes.
- [ ] Resend endpoint that invalidates the old token.
- [ ] Admin login separate from voter flow.
- [ ] Admin candidate CRUD and eligible email CSV import.
- [ ] Admin open and close, close is final.
- [ ] Admin turnout while open and results after close.
- [ ] Export package: database dump, results CSV, audit CSV.
- [ ] SMTP sending with no plaintext token written to disk.

## Phase 3 - Frontend

- [ ] Home page first, with status, instructions, and a text Profile link.
- [ ] Login page opened by Profile: email request then token entry.
- [ ] Candidates page behind login session.
- [ ] Vote page with one candidate selection and confirmation.
- [ ] Result page locked until close, then final results.
- [ ] Admin dashboard, stacked rows on mobile and tables on web.
- [ ] Empty, loading, error and success states from `DESIGN.md`.
- [ ] Keyboard, focus ring, labels, aria-live, 44px targets, reduced motion.

## Phase 4 - Email and deploy prep

- [ ] Configure campus SMTP in `.env.example`. Confirm quota and From address.
- [ ] `docker-compose.yml` with app and MySQL.
- [ ] Two runbooks: secondary PC plus Cloudflare Tunnel, and VPS plus Caddy.
- [ ] Scheduled `mysqldump` backups.
- [ ] Cold standby restore steps.

## Phase 5 - Verification

- [ ] Full dry run with fake voters.
- [ ] Load test 100 to 200 simultaneous voters.
- [ ] Exercise wrong token, expired token, used token, lockout, resend, not-open state.
- [ ] Backup restore test and power/network drill.
- [ ] Freeze code after the dry run.

## Phase 6 - Election day and closeout

- [ ] Monitor and back up every few hours.
- [ ] Close with committee present, export package.
- [ ] Keep backup 7 days, then purge emails, tokens and server data.

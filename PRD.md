# Product Requirements Document

## Summary

A self-hosted web app for a campus chief election lasting one to two days, with about 200 eligible voters. Voters request a token on demand, cast one anonymous ballot, and see a confirmation on screen. Admins manage the election and publish results only after closing.

## Users

- Voter: has an eligible email address and one vote. No account or password.
- Admin: runs setup, sending, monitoring and closeout. Separate login.

## Goals

- One person, one vote, with no ballot linked to a person.
- Simple enough for a short event and a small team.
- Works on a phone and reads well on a desktop.

## Non-goals

- No confirmation email.
- No separate eligibility-check page.
- No public results before close.
- No voter accounts or password login for voters.

## Pages

1. Home: first page on open. Shows election status, short instructions, and a text link labeled Profile.
2. Login: opened by the Profile link. Email field with "Send voting token", then token field with "Log in".
3. Candidates: list of candidates. Requires a valid login session.
4. Vote: one candidate selection and submit. Requires the same session.
5. Result: shows "Results are available after the election closes" until close, then final results. A tie is shown as a tie.

The Profile link opens the login form only. No profile data is stored.

## Voter flow

1. Open Home and see election status.
2. Click Profile to open Login.
3. Enter email and choose "Send voting token".
4. Server checks eligibility silently. If eligible, it generates a random token, stores only the SHA-256 hash, and emails the plaintext. The page always says: "If this email is eligible, a token has been sent."
5. Enter the token within 30 minutes and choose "Log in". A valid token creates a short-lived session and opens Candidates.
6. On Vote, pick one candidate and submit. `cast_vote` records the ballot and marks the token used in one transaction.
7. See "Your vote was recorded." No email follows.
8. After close, open Result for final results.

Rules: five failed token entries lock that email for 15 minutes. IP rate limits also apply. A resend invalidates the old token. A used token shows "You have already voted." A closed election shows its status. Lost tokens are replaced by admin resend.

## Admin flow

1. Setup: create election, add candidates, import eligible emails, test with fake data.
2. Sending: tokens are sent on voter request, not in advance. Admin can resend a failed token, which invalidates the old one.
3. Voting: turnout dashboard only. Candidate totals are not shown.
4. Close: final action. Results become visible. A tie is flagged for the committee, the app does not pick a winner.
5. Closeout: export package, keep backup 7 days, then purge emails, tokens and server data.

## Functional requirements

### Voter

- Login page with email request, then token entry. Candidates and Vote need a valid session.
- Generic response to a token request, so eligibility cannot be harvested.
- 30-minute token expiry. Invalid at close and on resend.
- Clear messages for already voted, token expired, too many attempts, bad token, and election not open.
- On-screen confirmation only. No email that could link a person to a ballot.

### Admin

- Separate login, candidate create and edit, eligible email CSV import.
- Open and close election. Close is final.
- Turnout while open, results after close.
- Resend token for a lost or failed message.
- Export package: database dump, results CSV, audit CSV.
- Scheduled `mysqldump` backup runs separately from the export button.

## Security and privacy

- Tokens are random, stored only as SHA-256 hashes, and marked used after voting.
- Ballots contain no voter ID and no timestamp. The app generates UUID v4 vote IDs.
- No email or token is written next to a vote, and request bodies are not logged.
- Audit logs cover admin actions and token sends keyed by hashed email, never ballot choice.
- HTTPS only, parameterized queries, rate limits, separate admin login.
- Plaintext tokens exist only in the sent message, never in a queue file or database.
- Database and server access are overseen by the election committee.

## Data model summary

- `elections`: status draft, open, or closed.
- `admins`: admin login records.
- `candidates`: election candidates.
- `voters`: eligible email, token hash, expiry, used flag, failed attempts, lock time.
- `votes`: anonymous ballot, candidate reference, UUID v4, no voter ID, no timestamp.
- `audit_logs`: admin actions and token send events.
- `v_turnout`: always available. `v_results`: returns rows only after close.
- `cast_vote`: one transaction, rejects bad token, used token, expired token, closed election, invalid candidate.
- Triggers block vote edits and deletes.

## Non-functional

- Campus or Workspace SMTP, quota to confirm before the dry run.
- Host undecided. App must run behind Cloudflare Tunnel on a Windows PC or behind Caddy on a VPS.
- Mobile first, then desktop enhancement. See `DESIGN.md`.
- Load target from the planning note: 100 to 200 simultaneous voters.

## Acceptance criteria

- All Phase 1 MySQL 8 tests in `TASK.md` pass.
- One eligible voter can request, receive and use one token, and cannot vote twice.
- Results stay hidden until close, and close cannot be undone.
- A tie is shown as a tie, not resolved by the app.
- Home opens first; Profile opens Login; Candidates and Vote require login; Result stays locked until close.
- Every voter and admin state has empty, loading, error and success views.
- Dry run and load test are recorded before election day.

## Open items

- Confirm the four palette hex values against the PNG in this folder.
- Confirm campus SMTP quota and From address.
- Decide primary host before the deploy phase.

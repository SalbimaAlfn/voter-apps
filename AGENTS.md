# Agent Routing

Work directory: `D:\voter-apps`.

Read order:

1. `PRD.md` for product requirements. It wins if the older planning note conflicts.
2. `DESIGN.md` for visual direction.
3. `TASK.md` for the build queue.
4. `Campus Voting App Planning Summary.md` for history only.

Active skills: `antislop` in DURING mode, and `ponytail`. `caveman` and `token-cutter` are not installed here, so apply their intent manually: short replies, no filler, cut repeated words.

Stack: Node + Express + EJS, MySQL 8, Docker. Campus or Workspace SMTP for token email.

## Rules

- No em dash character in any text we write. Use commas, periods, or parentheses.
- For UI work, read `DESIGN.md` first, then apply the antislop rules. Do not invent a new visual language.
- Every design decision gets a one-line reason in `DESIGN.md` before it ships.
- Mobile first. No horizontal overflow, no clipped text, 44px tap targets, visible focus, visible labels, keyboard operation, and an aria-live status region.
- Every data view needs an empty state, a loading state, and an error state.
- No dead controls. Every button or link does something real.
- No fabricated numbers, testimonials, security claims, logos, avatars, or people. Use a text wordmark and honest placeholders.
- No gradients, glow, glass, background grids, decorative icons, or web font requests. One light theme only.
- Do not log an email or token next to a vote. Do not write plaintext tokens to disk.
- Keep deploy host agnostic. The primary host is undecided and both runbooks are documented in the plan.
- Do not edit `Campus Voting App Planning Summary.md` unless asked.

## Working style

- Choose the smallest change that satisfies the requirement. Reuse what exists.
- Before creating a new abstraction, check the current files and PRD.
- Verify with the smallest meaningful check. Never claim a test passed unless it actually ran.
- Report in three short parts: what changed, what was checked, what remains.
- If a choice is reversible and small, pick a sensible default instead of asking.

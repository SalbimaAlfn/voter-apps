# Campus Voting App

Documentation first. This folder currently holds planning and specs, not a working app.

## Files

- `PRD.md`: current product requirements and source of truth.
- `DESIGN.md`: visual direction, palette, typography, layout and states.
- `AGENTS.md`: routing and rules for agents.
- `TASK.md`: build queue.
- `Campus Voting App Planning Summary.md`: original planning history, kept unchanged. If it conflicts with `PRD.md`, the PRD wins.

## Decisions in effect

- Node + Express + EJS, MySQL 8, Docker.
- About 200 eligible voters.
- On-demand token by email. Home first, Profile opens Login, then Candidates, Vote and Result.
- Campus or Workspace SMTP. Primary host undecided.
- One light theme, mobile first, desktop enhancement.

## Before the build

1. Confirm the four palette hex values against the PNG in this folder.
2. Confirm campus SMTP quota for about 200 sends plus resends and the From address.
3. Decide the primary host before the deploy phase. Both runbooks are planned.

## Skills

`antislop` runs in DURING mode. `ponytail` keeps changes small. `caveman` and `token-cutter` are not installed, so replies stay short without them.

## Status

No code, no database, no tests run. Nothing here should be read as a completed feature.

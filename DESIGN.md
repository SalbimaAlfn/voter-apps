# Design Direction

Reading this as: a campus election voting page for students and staff, in a civic print-like visual language, dial ENERGY 1 / RHYTHM 1 / MOTION 1.

This file is direction for the build, not a finished screen. It was written with antislop in DURING mode.

## Identity

An official ballot form, not a startup dashboard. The interface should read like a well-set campus notice: black rules, plain words, one clear action per step. Red marks a decision or a warning, never decoration.

Reasons, one line each:

- Palette from `Color Hunt Palette 000000830000bc0202ff0000.png`, read from its filename as four hex values.
- Light theme only, because an official form must look the same for every voter and needs no state on election day.
- System typeface stack, because it renders offline on any campus device with no network dependency.
- Rules and spacing instead of shadows, because hierarchy should come from structure, not elevation.
- ENERGY 1, because a public service form should not shout.
- RHYTHM 1, because a predictable layout reduces mistakes under time pressure.
- MOTION 1, because movement is not needed to explain a ballot.
- Profile is a text link, because no avatar asset was requested and it opens only the login form.

## Palette

| Role | Hex | Use | Contrast |
| --- | --- | --- | --- |
| Ink | `#000000` | Primary text, rules, meaningful icons | 21:1 on white |
| Deep red | `#830000` | Headings, links, focus ring, current step number | 10.8:1 on white |
| Signal red | `#bc0202` | Primary button fill, selected candidate, active state | 6.7:1 with white text |
| Alert red | `#ff0000` | Error dot or border only, never body text on white | 4.0:1 on white, so use `#bc0202` for error text |
| Surface | `#FFFFFF` | Page and panels | neutral |
| Neutral panel | `#F4F2F1` | Secondary panels and table stripes | neutral |
| Muted text | `#4A4A4A` | Helper text | 8.9:1 on white |

Only black and deep red are core colors. Signal red is the single accent. Alert red is a state color, not decoration. No other colors in the interface.

## Typography

- Stack: system UI, `-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif`.
- Body 16px, line height 1.5. Small text 14px minimum. Heading 32px, weight 700.
- Numbers use tabular numerals so turnout figures line up.
- Reason: familiar, offline, readable on cheap campus screens. No monospace headings, no uppercase tracking, no web font request.

## Layout

- Home: one column, max 40rem, status line, short instructions, and a text link labeled Profile. The link is text, no avatar or icon asset.
- Login: one column, max 32rem. Email request first, then token field and Log in button. One primary action per step.
- Candidates: plain list of rows, name and short details. No card grid. At 768px and above the list can use two columns.
- Vote: one candidate selection, one submit button, confirmation on the same page after submit.
- Result: one column, status message until close, then a simple results table. Mobile rows are labeled stacks.
- Admin page: max 72rem. At 768px and above, a left section list and a content area. At 1024px and above, wider gutters.
- Tables on web use columns. On mobile each row becomes a labeled stack. The table container may scroll sideways, the page may not.
- Spacing scale: 8px base, then 16, 24, 32. Section breaks use whitespace and a 1px black rule.
- Radius: 2px on inputs and buttons, 0 on panels. No pills.
- Borders: 1px `#000000` on controls, 1px neutral on table rows.
- Motif: a 3px black rule under each page title, and a deep red step number for the current step. Steps follow the real flow (email, token, candidate), not a template section.

Not used: gradients, glow, glassmorphism, shadows, background grids, decorative icons, stock illustrations, dark theme.

## States

- Empty Home: "Voting is not open yet." Empty Candidates: "No candidates have been added yet." Locked Result: "Results are available after the election closes." No placeholder rows.
- Loading: "Sending token..." and the button is disabled. "Recording your vote..."
- Error: "That token has expired. Request a new one." "Too many attempts. Try again in 15 minutes." Error text uses `#bc0202`.
- Success: "Your vote was recorded." No email is sent and no green is added.

## Accessibility and input

- Every field has a visible label. Status messages use an aria-live region.
- Focus ring: 2px `#830000`, offset 2px. Never remove the outline without this replacement.
- Tap targets at least 44px. Tab order follows visual order. Escape closes any dialog.
- Respect `prefers-reduced-motion: reduce`. There is no motion longer than 5 seconds.
- Whole pages declare `lang`, a unique `title`, header, main, and footer landmarks, one `h1`, and no zoom block.

## Web enhancement

Mobile is the baseline: 16px gutters, full width forms, stacked lists and tables. On desktop Home, Login, Vote and Result keep a narrow measure while Candidates and Admin gain columns and tables. This is the same design, not a separate mobile site.

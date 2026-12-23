# One Message: build spec for Shubham Sharma’s portfolio

Read this whole file before writing code. Where it is silent, ask the owner. Do not invent.

## 0. Your role
You are a senior front-end engineer and interaction designer. Build exactly this. Do not add sections, effects or libraries that are not listed. Before each phase is called done, run the checks in section 12.

## 1. The idea
The visitor writes one short message. That message then travels through the things Shubham has built, and each project does to it what the project really does: splits it, stops it for permission, notices it has drifted, teaches from it, delivers it, queues it, lays it out. At the end, the changed message arrives at Shubham, and the visitor can send it.

The portfolio is not a list of projects. It is one object, the visitor’s own words, being handled by his systems.

Who it serves: recruiters, freelance clients, hackathon and college peers.

Success: a visitor can say what three projects do after one pass, and can reach Shubham from the last screen.

## 2. Rules against the generic look
Never use:
- gradients, glows, neon, glassmorphism, blur
- particles, starfields, orbs, floating shapes, grid backgrounds
- rounded cards in a grid, drop shadows, pill badges, skill bars, percentage charts
- a fake terminal, fake operating system, boot screen or loading counter
- a “Hi, I’m …” hero with two buttons
- all-caps eyebrow labels, numbered 01/02/03 labels, emoji, arrows on buttons
- fade-and-slide-up on every block, custom cursors, scroll hijacking
- words such as passionate, crafting, seamless, cutting-edge, innovative, journey

Every movement must show what happened to the message. If it shows nothing, delete it.

## 3. Visual system

### 3.1 Colour
| Token | Value | Only used for |
|---|---|---|
| `--black` | `#000000` | page background |
| `--yellow` | `#FFD400` | the visitor’s message, and things that can be pressed |
| `--white` | `#FFFFFF` | headings and body text |
| `--grey` | `#8E8E8E` | secondary text |
| `--line` | `#2B2B2B` | 1px rules |
| `--red` | `#FF4A2E` | drift and errors only, nowhere else |

The site is dark only. Set `color-scheme: dark`. Text on yellow is black.

### 3.2 Type
One family: **Archivo** variable (weight and width axes), self-hosted as WOFF2, fallback `"Arial Narrow", Arial, sans-serif`. No second font and no monospace.

| Token | Desktop size/line | Mobile size/line | Weight | Width | Use |
|---|---|---|---|---|---|
| `--t-small` | 14/20 | 13/20 | 450 | 100 | captions, links in header |
| `--t-body` | 17/28 | 16/24 | 400 | 100 | paragraphs |
| `--t-lead` | 21/32 | 19/28 | 500 | 100 | the one sentence per station |
| `--t-title` | 30/36 | 26/32 | 700 | 112 | project names |
| `--t-message` | 52/56 | 32/36 | 800 | 75 to 100 | the visitor’s message only |

Use no other sizes. The message is the only large text on the site. Sentence case everywhere. Letter spacing 0, except `--t-message` at -0.01em. Maximum paragraph width 58 characters. Left aligned.

### 3.3 Space and shape
- Spacing scale: 4, 8, 16, 24, 40, 64, 104. Nothing else.
- Corners are square (`border-radius: 0`).
- Desktop: 12 columns, 24px gutter, 64px outer margin, maximum width 1280px.
- Mobile (below 760px): 4 columns, 16px gutter, 20px margin.
- Separate things with space first, then a 1px `--line` rule. Never with a box.

### 3.4 The strip (the signature object)
The message sits on a solid yellow strip with black text, 16px vertical and 24px horizontal padding, square corners, no shadow. It is one DOM element that persists across the whole page. It moves between positions using the FLIP technique with `transform` only. While moving it turns slightly in 3D (`perspective: 1200px`, at most `rotateX(12deg)`), like a paper tag being passed along. It settles flat.

## 4. Layout

Desktop station:
```
| Shubham Sharma                                   Plain version   Contact |
|                                                                          |
|  Project name          [========== the message strip ==========]         |
|  One sentence.                                                           |
|  What you can do.             (the project acts on the strip here)       |
|  Live site   Code                                                        |
|                                                                          |
|  ▮▮▮▯▯▯▯  3 of 7                                                         |
```
Text occupies columns 1–4, the action area columns 6–12.

Mobile station: header, project name, sentence, strip and action area, links, progress. One column. The strip is never wider than the screen and wraps onto several lines.

The progress marks are seven small squares. Filled means the station has been visited. Each is a button labelled with the project name.

## 5. Motion
- Standard: 420ms, `cubic-bezier(.2,.8,.2,1)`.
- Short (press, hover): 120ms, `ease-out`.
- Only `transform`, `opacity` and `clip-path`. Never animate layout properties.
- Native scrolling. Stations are `min-height: 100svh`. Use `IntersectionObserver` to move the strip. Never block or snap the scroll.
- `prefers-reduced-motion: reduce`: the strip changes place instantly and each result appears in its final state.

## 6. The stations, in order

Every station has: project name, one lead sentence, one instruction, a demonstration, and links. Under each demonstration show in `--t-small` grey: “A small demonstration, not the live system.” Scrolling past without interacting applies the default result, so nothing is ever blocked.

### 6.0 Opening
- Top left: “Shubham Sharma”. Top right: “Plain version”, “Contact”.
- Lead: “Write one message. I’ll show you what my work does with it.”
- Below: the empty strip with a real text input inside, placeholder “Build something with me”, maximum 80 characters.
- Button: “Send it through”. Enter does the same.
- Empty input uses the placeholder text.
- Under it, grey: “I’m Toxic. I build full-stack apps and multi-agent AI systems. 2x hackathon winner, Newton School of Technology, Rishihood University.”

### 6.1 RISHI
- Lead: “A multi-agent AI system where different agents take different parts of a job.”
- Instruction: “Split your message.”
- Action: the strip cuts into three pieces by words, each moving to a row named Chanakya, Kavach, Engineer. Each shows a one-line role, then the pieces rejoin. With fewer than three words, every agent receives a copy.
- Roles: `[OWNER: one true line per agent]`. Hide a role line until supplied.

### 6.2 VAYA
- Lead: “A local agent controller for Mac that asks before it changes anything.”
- Instruction: “An agent wants to add an exclamation mark. Allow it?”
- Action: a yellow gate bar stops the strip. Buttons “Allow” and “Refuse”. Allow adds “!” and lifts the bar. Refuse lifts the bar with the message unchanged. Both are recorded in the log. Default: Refuse.
- Detail line: “Own TCP protocol, asyncio server, eight connectors, Claude API tool use.”

### 6.3 DocSentry
- Lead: “Your code changed. Did your docs?”
- Instruction: “Change a word in your message.”
- Action: show two lines, “Documented” (the text as it stood on arrival) and the editable strip. Differing words get a red underline on the documented line, with “1 word has drifted” (plural as needed). Button “Update the docs” copies the current text over. Default: no edit, “Docs match”.
- Detail line: “Team project of four. Python, FastAPI, React, Ollama.”

### 6.4 Office Hours
- Lead: “Prof. Mug, an AI teacher. First place at Caffeine and Code with team Prayas.”
- Instruction: “Ask Prof. Mug about your message.”
- Action: one button, “Teach me”. A short scripted reply underlines the longest word and asks: “What do you mean by ‘{word}’?” No network call, no claim that this is the real AI. `[OWNER: confirm this fits how Prof. Mug teaches]`
- Links: https://office-hours-site.onrender.com and https://github.com/yats0x7/caffeine-code-ai-agent

### 6.5 Delulu
- Lead: “A college connection platform with real-time chat.”
- Instruction: “Deliver it.”
- Action: two plain columns, “You” and “Someone on campus”. The strip crosses, then shows “Delivered” and “Read”.
- Never describe Delulu as a dating app.
- Detail line: “Node.js, Express, Firestore, Supabase Postgres.”

### 6.6 Dineo Campus
- Lead: “Order ahead from campus canteens and skip the queue. Built with a team.”
- Instruction: “Order your message.”
- Action: the right end of the strip tears off as a pickup stub with a two-digit token and “Ready in a few minutes”.
- Link: https://app.dineo.co.in

### 6.7 Direct Dine
- Lead: “My web studio. Clients preview a site style for their industry before we build. I’m co-founder and lead developer.”
- Instruction: “Pick a style.”
- Action: three text buttons, “Restaurant”, “Clinic”, “Shop”. The strip is re-set as the headline of that layout using only Archivo width and weight changes and rules. No stock images.
- `[OWNER: confirm the three industries]`
- Link: https://directdine-web.vercel.app/

### 6.8 Arrival
- Lead: “It reached me. Send it?”
- The strip shows the final message. Below it, the log as plain lines, one per station, saying what happened (for example “VAYA: you refused the change”).
- Primary button “Send to Shubham”: opens `mailto:clashsharma0707@gmail.com` with subject “From your portfolio” and the message as body, URL-encoded.
- Secondary: “Copy email”, GitHub (https://github.com/shubhamsharma0707), LinkedIn (https://linkedin.com/in/shubham-sharma-9247393aa).
- “Write another” resets to the opening.

## 7. Plain version
Route `/plain`: static HTML, readable in under a minute. Name, one-line summary, education, then each project with two sentences, stack and links, then contact. A résumé PDF link if `public/resume.pdf` exists. No animation. Works without JavaScript.

## 8. Content rules
- No internships. Do not mention Clinch Cloud Workforce or EMBLA.
- No phone number on the public site.
- No invented numbers, users, ratings or quotes.
- Never publish security findings about any project.
- Mark team projects as team projects.

## 9. Engineering

**Stack:** Vite, React, TypeScript (strict), plain CSS with custom properties. No Tailwind, no component kit, no Three.js, no animation library. Use the Web Animations API. Deploy on Vercel. Pre-render `/plain`.

```
src/
  content/projects.ts      all copy and links, typed
  state/message.ts         reducer: original, current, documented, log[]
  components/Strip.tsx     the single persistent strip
  components/Station.tsx   shared layout and visit detection
  stations/*.tsx           one file per project
  components/Progress.tsx
  pages/Plain.tsx
  styles/tokens.css
```

Each station implements `run(message) -> { message, logLine }` as a pure function, tested without the DOM. Re-running a station replaces its own log line and must not apply its change twice. Editing the opening message resets everything.

The visitor’s text stays in the browser. No storage server, no analytics on its contents. Render it only as text. Never use `dangerouslySetInnerHTML`.

## 10. Accessibility
- Full keyboard use. Visible focus: 2px yellow outline, 3px offset. On yellow, use black.
- One `h1`, then `h2` per station. Real buttons and labels.
- Announce each result through one `aria-live="polite"` region.
- Targets at least 44px. Colour is never the only signal.
- Usable at 200% zoom and 320px width.

## 11. Performance and sharing
- Under 120 KB compressed JavaScript, LCP under 2s on mid-range mobile, CLS under 0.05, 60fps while the strip moves.
- Title “Shubham Sharma, developer”, meta description, a black and yellow social image showing the strip.

## 12. Acceptance checks
1. With no interaction, scrolling reaches the arrival screen with a sensible log.
2. An 80-character message and a single 80-letter word do not break the layout at 320px.
3. Text such as `<img src=x onerror=alert(1)>` shows as plain text.
4. Keyboard only: every station can be completed and the email opened.
5. Reduced motion shows no travel.
6. Screenshot each station at 390×844 and 1440×900. Compare with sections 2 and 3, and fix anything that breaks them.
7. Ask: could this screen belong to any other developer? If yes, the project’s real behaviour is not showing. Fix that.

## 13. Build order
1. Tokens, type and static layout of all stations with real copy. Stop and show screenshots.
2. Message state and station functions with tests.
3. The strip and its movement.
4. Demonstrations, one at a time.
5. Plain version, accessibility, performance.

## 14. Project map (memory for the agent)
```mermaid
graph LR
  Input[Visitor message] --> RISHI --> VAYA --> DocSentry --> OfficeHours --> Delulu --> Dineo --> DirectDine --> Send[Email to Shubham]
  State[(message state and log)] --- Input
  State --- Send
  Content[projects.ts] --> Plain[Plain version]
  Content --> RISHI
```
Record each owner decision in `DECISIONS.md` with the date, and read it before every session.

## 15. Ask the owner before launch
- One line each for Chanakya, Kavach and Engineer.
- Screenshots and repository links for projects that have none here.
- A résumé PDF.
- Whether to add harness, Velvet or SplitSeat (left out for now).

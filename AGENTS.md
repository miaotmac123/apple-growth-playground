# AGENTS.md

This file is for future coding agents working on this repo. Read it before making product or code changes, and keep it current when behavior, structure, or strategy changes.

## Project Summary

Apple Growth Playground (`Apple 成长乐园`) is a local-first, child-friendly learning website for Zhang Baoqi (`张宝琦`, nickname `Apple`, age 3). The project started as an Ultraman recognition game and is evolving into a long-lived growth product with learning, play, habits, rewards, and later a RAZ reading system.

The current app is intentionally simple:

- Plain `HTML + CSS + JavaScript`
- No build tool
- No framework runtime
- Local browser storage only
- Static-host friendly

## Product Direction

The long-term product is a family-owned growth website with these pillars:

- Learning: matching, arithmetic, alphabet, later RAZ reading and leveled English
- Entertainment: Ultraman recognition and collectible character experiences
- Life habits: daily routines like brushing teeth, drinking water, bedtime story
- Growth system: stars, badges, streaks, history, and emotionally warm feedback

Near-term strategy:

1. Keep the current app stable and playable as a static site
2. Improve the documentation and content system
3. Introduce a real RAZ local content library and check-in workflow
4. Expand toward a parent-manageable learning product

## Hard Constraints

- Do not introduce a build system unless the user explicitly asks
- Keep the app runnable through static hosting
- Prefer large touch targets and image-first interaction
- Avoid text-heavy UI for the child-facing experience
- Wrong answers should stay gentle and non-punitive
- Persist lightweight state in `localStorage`
- Prefer incremental changes over architecture rewrites

## User Preferences

- The user is highly sensitive to token usage
- Keep exploration tight and avoid redundant reads or repeated explanations
- For git and routine workflow tasks, prefer concise status reporting
- When possible, shape the repo so future models can understand it from docs first
- If DeepSeek quality is weak for core implementation, prefer GPT-5 level reasoning and code quality

## Current App Structure

Main runtime files:

- `index.html`: root shell, toast, reward modal, script/style includes
- `styles.css`: all layout, typography, responsive rules, and component styling
- `script.js`: app state, routing, quizzes, rendering, rewards, speech, local persistence

Important asset groups:

- `assets/library/`: general sticker assets for learning, life, and rewards
- `assets/ultraman/`: base Ultraman image set
- `assets/ultraman-extra/`: expanded Ultraman image set
- `assets/audio/heroes/`: pre-generated local hero-name audio previews

Utility scripts:

- `scripts/download-ultraman-assets.mjs`
- `scripts/download-extra-ultraman-assets.mjs`
- `scripts/deepseek-map-ultraman.mjs`
- `scripts/deepseek-review.mjs`

Legacy snapshot files:

- `index.legacy.html`
- `styles.legacy.css`
- `script.legacy.js`

## Current Runtime Model

`script.js` renders everything into `#app`.

Key globals:

- `profile`: child profile labels
- `STORAGE_KEY`: localStorage key, currently `apple-growth-v1`
- `assets`: named image paths
- `heroes`: Ultraman data with image arrays and local audio previews
- `habits`: daily habit task data
- `matchItems`: image matching pool
- `modules`: home module cards
- `state`: persisted local app state
- `route`: current top-level view
- `learningTab`: current tab inside learning
- `quiz`: active quiz session or `null`

Supported quiz types today:

- `match`
- `math`
- `english`
- `hero`
- `wrong`

Current top-level modules today:

- Home
- Learning
- Hero
- Life
- Garden

## Planned Major Capability

The next major product feature is a `RAZ` subsystem inside Learning:

- Full local RAZ content library
- Level-based book catalog
- Covers and audio
- Daily assignment/check-in flow
- Reading progress per book
- Parent-visible settings and progress

This should be implemented as a local content and manifest system, not as a hardcoded front-end list.

## Documentation Contract

Before making large changes, keep these docs aligned:

- `README.md`: user-facing overview and setup
- `BUSINESS_PLAN.md`: market/product/business framing
- `docs/PRODUCT_BRIEF.md`: product scope, audience, feature model
- `docs/ROADMAP.md`: milestone sequence and what is next
- `AGENTS.md`: coding-agent context and repo constraints

If you add a meaningful product subsystem, update at least:

1. `README.md`
2. `AGENTS.md`
3. One product-facing doc under `docs/`

## Coding Guidance

- Prefer extending current single-file patterns before inventing abstractions
- Reuse current reward, toast, and local-storage patterns where sensible
- Keep child-facing interactions visual and short-session oriented
- For new learning systems, separate content data from rendering logic when possible
- If a feature introduces a real content library, prefer JSON manifests over hardcoding arrays in `script.js`

## UX Notes For This Product

- Default to 3 choices for image games
- Default to short rounds, currently 5 is the safest baseline
- Speech and audio should support low-reading users
- The child should be able to play without reading interface text
- Parent controls should stay light and hidden from the main child flow

## Verification

There is no automated test suite yet.

For frontend changes:

- Open the site in a browser
- Check desktop and mobile-width layout
- Verify the changed module flow end to end
- Confirm localStorage-backed progress survives refresh
- Check console for runtime errors

For content-manifest work:

- Confirm generated manifest paths resolve correctly
- Confirm missing assets are handled gracefully
- Confirm child-facing UI does not show incomplete items by default

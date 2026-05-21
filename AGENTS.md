# AGENTS.md

This file is for future coding agents working on this repo. Keep it current when project behavior, structure, or constraints change.

## Project Summary

Apple 成长乐园 is a local-first browser game collection for a 3-year-old child. It uses large images, speech prompts, short sessions, stars, badges, and gentle feedback. The app is intentionally simple: plain HTML, CSS, and JavaScript with no build tool and no runtime dependencies.

## Hard Constraints

- Do not introduce a build system unless the user explicitly asks.
- Keep the app runnable by opening `index.html` directly.
- Prefer large touch targets, image-first interactions, and short rounds.
- Avoid text-heavy instructions inside the UI.
- Wrong answers should be gentle: no punishment, no harsh sounds, no blocking.
- Persist lightweight progress in `localStorage`.

## User Preferences

- The user prefers low-token execution for routine git work.
- For commit/push requests, avoid dumping full diffs unless needed for safety.
- Keep progress messages brief; report the final commit hash, branch, and push result.
- It is okay to run concise checks such as `git status --short`, syntax checks, and `git log -1 --oneline`.

## Main Files

- `index.html`: root shell, toast, reward modal, script/style includes.
- `styles.css`: all styling and responsive layout.
- `script.js`: app state, routes, quiz builders, render functions, speech, rewards, event delegation.
- `assets/library/`: general child-friendly sticker assets.
- `assets/ultraman/` and `assets/ultraman-extra/`: hero images.
- `README.md`: user-facing project overview.

## Current App Model

`script.js` renders everything into `#app`.

Important globals:

- `profile`: child profile labels.
- `STORAGE_KEY`: localStorage key, currently `apple-growth-v1`.
- `assets`: named image paths.
- `heroes`: Ultraman quiz/image album data.
- `habits`: life task data.
- `matchItems`: image-matching game item pool.
- `modules`: home module cards.
- `state`: loaded from localStorage.
- `route`: current top-level route.
- `learningTab`: current learning tab.
- `quiz`: active quiz session, or `null`.

Quiz flow:

1. `startQuiz(type)`
2. `buildQuestions(type)`
3. `renderQuiz()`
4. `answerQuestion(answerId, button)`
5. `nextQuizStep()` or `finishQuiz()`

Supported quiz types:

- `match`: find the same image.
- `math`: simple 10-and-under arithmetic.
- `english`: letter listening.
- `hero`: Ultraman image recognition.
- `wrong`: review math/English wrong answers.

## How To Add A Small Game

Prefer adding a new quiz type before creating a separate engine.

Typical steps:

1. Add a data pool near `matchItems`, `habits`, or `heroes`.
2. Add a builder like `buildColorQuestions(count)`.
3. Add the type to `buildQuestions(type)`.
4. Reuse `renderQuiz()` if possible. Add only small optional fields such as `targetImage`.
5. Add an entry in `renderLearningTab()` or another module hub.
6. Add minimal CSS only for new visual states.
7. Update `README.md` and this file.

## 3-Year-Old UX Notes

- Default to 3 choices for image games.
- Keep sessions short: 5 questions is the safest default.
- Use speech prompts through `say()` / `sayLater()`.
- Prefer recognisable pictures over abstract icons.
- Use immediate visual feedback for correct answers.
- Avoid requiring drag, long press, keyboard input, or precise reading.

## Verification

For simple changes:

- Open `index.html` in a browser.
- Check mobile-width layout.
- Start the changed quiz type.
- Verify correct answer advances and wrong answer stays gentle.
- Check the console for errors.

There is no automated test suite yet.

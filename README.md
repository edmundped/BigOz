# Big Oz

Big Oz is an offline study app for working professionals. It holds three things:

- **Resources, Incentives and Market Failures:** four weekends of microeconomics applied to Africa's resources and markets. Each weekend's lectures and cases are short interactive modules, with flashcards, quizzes, case maps and the Cartel game.
- **Managerial Finance:** mastery practice, teach mode, case analysis, a formula map and calculator support.
- **Economics warm-up:** the 14 topics the course assumes you know, with interactive graphs, practice sets and a readiness check. It has its own tab and keeps its own progress, separate from the course.

Everything is in one `index.html`. It needs no server, no account and no build step to run, works offline once loaded, and installs to a phone's home screen. Progress is saved only on the device; the ☰ menu saves and restores a backup file.

## Look

A light, neutral frame with serif headings, and every interactive diagram on the same dark "stage" in both light and dark mode, so the graphs carry the colour. System fonts only, to keep data costs down.

## The course

| Tab | What it holds |
|---|---|
| Course | The current weekend's modules as picture tiles (each tile is the module's own graph), deadlines, the four weekends, and the readings shelf |
| Practise | Flashcards (spaced repetition) and quizzes, per module, per weekend or all together |
| Play | Cartel, against the computer |
| Progress | Modules done, flashcards mastered, points, study days and the case files found in Play |
| Warm-up | The prerequisite economics, kept apart |

A module is a deck of cards: key ideas, Ghana and Africa examples, worked examples, interactive explorers, multiple choice, calculations with worked steps, true or false, drag to sort, match, put in order, and tappable case maps. Graded work stays graded: case and problem-set modules use different numbers, reflect cards ask the questions without answering them, and case maps show only facts from the case.

## Cartel

You run a cement firm in a fictional town. Two computer-run rivals have agreed to fix prices with you:

- **Kente Cement** is steady. It keeps its word but punishes a cheat, and it only confesses late, when the raid risk is high or it has been cheated.
- **Volta Blocks** is sharp. It is tempted to cheat early and races to confess as the raid risk climbs.

Each of six quarters you keep the cartel price, undercut it, or confess to the competition authority. The chance of a dawn raid rises every quarter. With leniency on, the first firm to confess pays no fine and the second pays half; with it off, everyone caught pays in full. Undercutting two quarters running starts a price war. There are six endings ("case files"); each debrief shows who gained and who paid, names the idea, and links back to the lecture. All numbers are illustrative.

**Challenge codes.** Each game ends with a code such as `BO-1ZR1IP-L100-8C` (the game's seed, the leniency setting, your score and a check). A classmate who enters it plays the same rivals and the same raids, and sees both results side by side. "This week's cohort game" gives everyone the same seed for the week; pasting classmates' codes builds a small chart of how the group did. No server is involved.

## Adding a module or a weekend

Sources live in `build/`:

- `build/course/_engine.js` and `_engine.css`: the module player, course pages and case maps.
- `build/course/_cartel.js` and `_cartel.css`: the Cartel game and the module tiles.
- `build/course/w<week><id>.js`: one file per module, `CRS_MODULES.push({...})`.
- `build/course/x_*.js` and `.css`: the course explorers (`ECONX.crs_<name>`).
- `build/econx/`: the warm-up explorers.

Run `python3 build/integrate.py` to splice them into `index.html` between the marked comments (it checks the script with `node` if installed). Link a new module from its session in `PREP_WEEKS` (`mod:["w2l1"]`). The weekend timetable also lives in `PREP_WEEKS`.

## Publish with GitHub Pages

Push the folder to a repository, then in Settings → Pages choose the main branch and the root folder. Bump `CACHE` in `sw.js` whenever you publish, so installed copies pick up the change.

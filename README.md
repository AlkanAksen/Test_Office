# Test Office — TMMi v2.0 & TAMAR Interactive Learning Simulation

**Test Office** is an interactive, browser-based educational game built for **SENG 440** at fictional **KıyıPay Financial Technologies**. You sit behind Process Inspection Booth `04` over three workdays (`08:00`–`17:00`), inspect process documentation submitted by engineering and quality stakeholders, spend limited work time and scan credits wisely, and make evidence-based verdicts aligned with **TMMi Framework v2.0** and **TAMAR**.

It requires **zero installation, zero build step, and zero backend**: open `index.html` directly via `file://` or serve the directory over any static HTTP server.

![Test Office Start Screen](docs/screenshots/start.png)

---

## Table of Contents

- [Project Overview](#project-overview)
- [Technologies and Architecture](#technologies-and-architecture)
- [Installation and Running the Project](#installation-and-running-the-project)
- [Project Structure](#project-structure)
- [Gameplay and Mechanics](#gameplay-and-mechanics)
- [Development and Customization Guide](#development-and-customization-guide)
- [Troubleshooting](#troubleshooting)
- [Asset Credits & Usage Notice](#asset-credits--usage-notice)

---

## Project Overview

### Educational Purpose & Design Philosophy
Traditional TMMi and assessment study relies heavily on passive reading. **Test Office** applies the principle **"Builds situations with cards, manages resources and points"** so learners practice auditing real-world artifacts against TMMi v2.0 Level 3 and TAMAR requirements:

- **Distinguish claims from objective evidence:** Employees present confident claims in the booth dialogue and claim box; learners cross-check those claims against submitted working records.
- **Recognize missing vs. sufficient evidence:** Some dossiers intentionally ship with only two cards, forcing the learner to decide whether critical evidence is genuinely missing (worth spending a scan credit) or whether the available records already prove a contradiction.
- **Internalize TMMi v2.0 & TAMAR standards:** Every verdict displays immediate educational feedback citing the exact **TMMi v2.0** or **TAMAR** basis (using TMMi v2.0 terminology—never legacy R1.3 `SG`/`SP` labels).

### Card-Based Learning System
Each scenario contains **2 initial cards** (requiring careful check for missing evidence) or **3 initial cards**, plus **1 optional scanned evidence card** (`scanDocument`) drawn from three visually distinct document types:

| Card Type Key | Turkish Title | English Title | Purpose |
| :--- | :--- | :--- | :--- |
| `meeting` | İnceleme Toplantı Kaydı | Review Meeting Record | Captures review minutes, course rosters, governance meetings, SLA targets, and TAMAR plans. |
| `tracking` | Sorun Takip Listesi | Issue Tracking List | Tracks open/closed defects, action follow-ups, team compliance gaps, or TAMAR goal ratings (`F`/`L`/`P`). |
| `evidence` | Test Kanıtı ve Sonuç Kaydı | Test Evidence & Results | Holds sprint defect logs, release sign-offs, load/soak metrics, security test outputs, and interview matrices. |

### Educational Coverage (K4 · K5 · K6 · 3 Workdays · 9 Scenarios)

| Day | Date | Scenario ID | Visitor | Unit & Topic Coverage | Cards on Desk | Scan Needed? | Correct Verdict |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Day 1** | 25 Nov | `d1-c1` | Maya | **K4 · 3.2 Test Training Program** (on-the-job effectiveness, p. 86) | `meeting`, `tracking` | Yes (`evidence`) | **Return** |
| **Day 1** | 25 Nov | `d1-c2` | Victor | **K5 · 3.5 Peer Reviews** (issue verification & closure, pp. 105–106) | `meeting`, `tracking` | No | **Return** |
| **Day 1** | 25 Nov | `d1-c3` | Rosa | **K4 · 3.1 Test Organization** (independent reporting & roles) | `meeting`, `tracking`, `evidence` | No | **Approve** |
| **Day 2** | 26 Nov | `d2-c1` | Jade | **K4 · 3.3 Test Process and Integration** (consistent SDLC gates) | `meeting`, `tracking`, `evidence` | No | **Return** |
| **Day 2** | 26 Nov | `d2-c2` | Sam | **K5 · 3.4 Non-functional Testing** (measurable SLA verification) | `meeting`, `tracking` | Yes (`evidence`) | **Approve** |
| **Day 2** | 26 Nov | `d2-c3` | Otto | **K5 · 3.5 & 3.4 Security Review** (prep/checklists & security coverage) | `meeting`, `evidence` | No | **Return** |
| **Day 3** | 27 Nov | `d3-c1` | Nina | **K6 · TAMAR Planning & Evidence** (artifact + interview corroboration) | `meeting`, `tracking` | Yes (`evidence`) | **Approve** |
| **Day 3** | 27 Nov | `d3-c2` | Victor | **K6 · TAMAR Rating & Level Decision** (no level attainment with `P` rating) | `meeting`, `tracking`, `evidence` | No | **Return** |
| **Day 3** | 27 Nov | `d3-c3` | Theo | **K6 · TAMAR-linked Improvement Recommendation** (priority, budget, pilot criteria from course material) | `meeting`, `tracking` | Yes (`evidence`) | **Approve** |

### Resource, Scoring & Station Mechanics
- **Resources (`GAME_CONFIG.resources`):** Each workday refreshes to **100 work time units** and **3 scan credits**. Opening a card (`-3`), requesting Coordinator Clara's hint (`-4`), scanning additional evidence (`1 credit` + `-14` time), and submitting a verdict (`-10`) deduct work time and advance the workday clock (`08:00` → `17:00`).
- **Evidence-Based Scoring (`GAME_CONFIG.scoring`):** Correct approval (`+10`), correct return (`+10`), justified scan (`+5`), unnecessary scan (`-3`), incorrect approval (`-15`), incorrect return (`-10`). Double-scoring per case is blocked via flags inside `caseState`.
- **Interactive Stations:** **Archive** displays approved records; **Return Tray** stores returned dossiers with points and expert alignment status. The separate **Scan Evidence** action retrieves missing scenario-specific evidence once per case.

---

## Technologies and Architecture

### Tech Stack
Only standard web platform technologies exist in this repository—**no frameworks, no Node packages (`package.json`), no bundlers, no backend server, and no database**:

- **HTML5 (`index.html`):** Semantic layout for the Start Screen, HUD Topbar, Inspection Booth, Desk Panel, File Route Sidebar, and six interactive modals (`pauseMenuOverlay`, `feedbackOverlay`, `dayEndOverlay`, `trayOverlay`, `rulesOverlay`, `routeOverlay`).
- **CSS3 (`style.css`):** Responsive grid/flexbox layouts, CSS custom properties (`:root`), `border-image` 9-slice parchment frames (`paper-9slice.png`), pixel-art crisp rendering (`image-rendering: pixelated`), non-blocking toast animations (`.score-toast`), and breakpoints (`1150px`, `820px`, `730px`, `640px`, `420px`, plus `prefers-reduced-motion`).
- **Vanilla ES6+ JavaScript (`i18n.js`, `game.js`):** Loaded sequentially with `<script defer>` in global scope so the app works identically under `file://` (without ES module CORS restrictions) and HTTP.
- **HTML5 Canvas 2D API:** Renders sprite-sheet character animations (`personCanvas` with `idle`, `walk`, `waving`) and Coordinator Clara's portrait (`claraPortrait` with `still`) using exact per-character crop bounds (`CROP`).
- **Web Storage (`localStorage`):** Persists the selected UI language under `'testVeznesi_lang'` inside `try/catch` guards.

### Architecture Overview

1. **Centralized Localization & Scenario Data (`i18n.js`)**
   - `UI_TEXT` stores complete `tr` and `en` dictionaries for all menus, HUD metrics, tooltips, placeholders, notifications, station titles, modal labels, and File Route labels.
   - `CARD_TYPES_I18N` and `DAYS_I18N` store parallel `tr` and `en` card metadata and all 9 scenario definitions matched by stable case ID (`d1-c1` … `d3-c3`).
   - Helper API: `getLang()`, `setLang(lang)`, `t(key, vars, lang)`, `getCardTypes(lang)`, `getDays(lang)`.
2. **State & Gameplay Controller (`game.js`)**
   - `GAME_CONFIG` centralizes all time costs, shift start/end minutes, scan credits, and point deltas.
   - `caseState` tracks per-case runtime flags (`note`, `scanned`, `scanScored`, `hintUsed`, `decisionScored`, `timeChargedForDecision`, `completed`, `verdict`, `pointsEarned`).
   - `archiveRecords` and `returnRecords` store completed case IDs, verdicts, expert-match booleans, and earned points, resolving localized titles/bases dynamically when opening modals.
   - Pause & Session Management (`isPaused`, `pausedAt`, `hasActiveSession`) freezes `consumeTime()`, desk clicks, and `requestAnimationFrame` elapsed animations while `#pauseMenuOverlay` is open, and preserves incomplete sessions behind a `#continueGameButton` on the Start Screen.
   - Live Language Switching (`changeLanguage()`) re-applies `data-i18n*` attributes (`applyStaticTranslations()`) and refreshes HUD, booth, active card (`activeDocIdx`), and any open modals (`refreshRenderedViewOnLangSwitch()`) without resetting score, time, credits, or opened cards.
3. **3-Layer Inspection Booth & File Route (`style.css` + `index.html`)**
   - The `.glass` viewport layers background wall furniture (`cork_board.png` behind `bookshelf.png` and `filing_cabinet.png`), centered animated visitor (`#personCanvas`), and foreground counter (`inspection_counter.png`) overlapping the visitor's lower torso.
   - `#routeOverlay` uses `assets/map/v11/scroll-open/7.png` with padded safe zones (`92px 54px 104px 54px` on desktop) so titles and day cards sit cleanly below the top-left bookmark ribbon and above the bottom-right compass medallion.

---

## Installation and Running the Project

### 1. Prerequisites
- **Required:** Any modern web browser (Google Chrome, Microsoft Edge, Mozilla Firefox, or Apple Safari).
- **Optional:**
  - **Git** — to clone the repository.
  - **Python 3** — only needed if you want to serve the project over a local HTTP server instead of opening `index.html` directly.
  - **Node.js** — only needed if you want to run syntax checks (`node --check`) during development.

### 2. Clone the Repository
```bash
git clone https://github.com/hmelihalan/440.git
cd 440
```

### 3. Install Dependencies
**None.** There is no `package.json` or dependency installation step. All scripts, styles, and image assets live locally in the repository.

### 4. Run the Project Locally

#### Option A — Zero-Install Browser Launch (`file://`)
Open `index.html` directly in your browser (double-click in File Explorer/Finder, or launch from terminal):

```powershell
# Windows (PowerShell)
Start-Process .\index.html
```

```bash
# macOS
open index.html

# Linux
xdg-open index.html
```

#### Option B — Local Development Static Server (HTTP)
Start a static server from the repository root (`440/`) using Python 3:

```powershell
# Windows (PowerShell)
py -m http.server 8000 --bind 127.0.0.1
```

```bash
# macOS / Linux
python3 -m http.server 8000 --bind 127.0.0.1
```

### 5. Local URL
When using Option B, open:
```text
http://127.0.0.1:8000/index.html
```

### 6. Production / Build
No compilation, bundling, or transpile build is required or configured. To host or share the playable application, deploy `index.html`, `style.css`, `i18n.js`, `game.js`, `quiz.js`, and the `assets/` folder on any static host (or distribute as an offline folder). **Do not redistribute raw asset packs separately.**

*(Optional syntax check for contributors with Node.js installed:)*
```bash
node --check i18n.js
node --check game.js
```

---

## Project Structure

```text
440/
├── index.html                    # Main entry point, Start Screen, Booth/Desk HUD, and all modals
├── i18n.js                       # Bilingual dictionaries (UI_TEXT), CARD_TYPES_I18N, and K4–K6 DAYS_I18N data
├── game.js                       # GAME_CONFIG, sprite canvas loop, resource/score logic, pause & route UI
├── quiz.js                       # Eight-item draft pre/post assessment and learning-outcome mapping
├── style.css                     # Pixel-art theme, 3-layer booth stacking, 9-slice parchment frames, responsive CSS
├── AGENTS.md                     # Repository workflow & mandatory PROMPTS.md logging rule
├── PROMPTS.md                    # Verbatim archive of project prompts and AI summaries
├── README.md                     # Technical documentation and setup guide
├── docs/
│   ├── YONERGE_OZET.md           # Course requirement summary (K4–K6 scope, TMMi v2.0 rules)
│   ├── TASARIM_DOSYASI_TASLAK.md # Draft learning design, alignment, mapping, misconception sections
│   ├── PILOT_KAYIT_SABLONU.md    # Anonymous real-participant pilot recording form
│   └── screenshots/             # Screenshots for the learner guide and README
└── assets/
    ├── characters/               # Visitor sprites (Maya, Victor, Rosa, Jade, Sam, Otto, Nina, Theo) + Clara portrait
    ├── office/                   # Booth furniture, inspection counter, desk tools, card & station icons
    ├── paper/                    # 9-slice parchment, day cycle medallions, rulebook icons, 20 stamp frames
    └── map/                      # Progress bar graphics, close button, and v1.1 unrolling parchment route assets
```

---

## Gameplay and Mechanics

### Draft Pre/Post Assessment
The main **Start Game** button enters the game immediately. The separate **Pilot with pre/post-test** button starts an optional measurement run with an eight-question pre-test. After its final workday, the same questions form a post-test; the results show both scores, the change, and an answer key. The four draft outcomes and question mappings are in `quiz.js` (`QUIZ_OUTCOMES` and `QUIZ_ITEMS`). The pre-test does not reveal answers before gameplay.

**Academic review required:** These are implementation drafts derived from the in-game cases. Under the project guideline, the team must author/verify the final TMMi/TAMAR mapping, question wording, expert answers, page references, and misconception rationale against the supplied sources. Pilot results still have to be gathered from real learners and documented separately.

The editable design-file draft is in `docs/TASARIM_DOSYASI_TASLAK.md`; the real-participant pilot form is in `docs/PILOT_KAYIT_SABLONU.md`. Neither is a completed submission PDF.

The design draft now contains page-level source pointers for all nine scenarios. TMMi v2.0 process area 3.3 is correctly named **Test Process and Integration**. TAMAR R1.3 governs the assessment method; the final improvement-plan case also draws on the separate SENG 440 continuous-improvement lecture. The source pointers and expert decisions remain subject to team review under the course guideline.

1. **Start Screen & Language Toggle:** Launches paused (`gameStarted = false`) with zero resource drain. Players can select **Türkçe** or **English** before starting. **Start Game** / **Oyuna Başla** enters Day 1 directly (`25 November · 08:00`); **Pilot with pre/post-test** opens the optional pre-test first.
2. **Scenario Initialization (`renderCase`):** Updates booth identity, dialogue, claim, queue counter, and HUD (`dayLabel`, `clockReadable`, `timeBarFill`, `scanCreditsValue`, `scoreValue`), while animating the visitor walking into Booth `04`.
3. **Inspecting Case Cards (`openDocument`):** Each card tab must be opened before verdict stamps (`Approve`, `Return`) or `Scan Evidence` unlock. Opening any unread card for the first time deducts `3` work time (`openDocTimeCost`). Read tabs display `✓ OKUNDU` (TR) or `✓ READ` (EN).
4. **Desk Tools:**
   - **Call Coordinator (`#phoneButton`):** Displays Coordinator Clara's portrait and TMMi/TAMAR hint for the active case (`-4` work time on first click; free on re-view).
   - **Review Note (`#noteButton`):** Opens a note drawer saved into `caseState[id].note` and echoed in the verdict feedback modal.
5. **Requesting Additional Evidence (`scanCurrentCase`):** Enabled once all initial cards are read, the case has not yet been scanned, `scanCredits > 0`, and `remainingTime >= 14`. Spends `1` scan credit and `14` time, animates a ghost card toward the **Scan Evidence** action, awards `+5` (**Justified Scan**) if `needsScan === true` or `-3` (**Unnecessary Scan**) if `false`, and opens the newly retrieved card on the desk.
6. **Stamping, Scoring & Stations (`submit`, `evaluateVerdict`, `finalizeToStation`):**
   - Submitting **Approve** or **Return** spends `10` work time (`decisionTimeCost` once per case), plays the 20-frame stamp animation (`assets/paper/stamped/1..20.png`), evaluates the verdict against `item.needsScan` + `item.finalCorrect`, shows a non-blocking `.score-toast`, and reveals the Feedback Modal.
   - Wrong verdicts let the learner click **Review case again** / **Dosyaya tekrar bak** to re-examine cards before moving on (without awarding score twice), or advance directly.
   - Finalized dossiers animate cleanly (`flyCardTo`) into **Archive** (`approve`) or **Return Tray** (`return`), both inspectable anytime via `#trayOverlay`.
7. **Day Progression & End-of-Shift (`showDayEndScreen`, `handleDayEndAction`):** Reaching the end of a day's 3 cases—or hitting `0` remaining work time early—opens the Day End summary showing completed dossiers, day score delta, and total score. Proceeding to Day 2 or Day 3 resets work time to `100` and scan credits to `3`; finishing Day 3 opens the post-test only in pilot mode, otherwise replay begins directly.
8. **In-Game Menu & Return to Main Menu:** Clicking **`☰ Menü` / `☰ Menu`** (or pressing `Escape` when no sub-overlay is open) opens `#pauseMenuOverlay`, pauses timers and animations, lets the player switch languages in place, or choose **Return to Main Menu**. Returning requires confirmation (`#confirmReturnBox`) warning about unsaved new-game loss; confirming returns to `#startScreen` with **Continue** (`Devam Et`) available so unfinished progress is preserved until **Start New Game** is explicitly chosen.
9. **Switching Between Turkish & English:** Available at any time from the top-right toggle on the Start Screen or inside the In-Game Menu. Turkish (`'tr'`) is the default for new visitors; switching updates all static labels, active documents, station records, open modals, and notifications immediately without resetting case progress, score, time, or credits, and persists via `localStorage` (`testVeznesi_lang`).

---

## Development and Customization Guide

### 1. Add a New Educational Scenario
Open `i18n.js` and add a matching case object—with the **exact same `id`**—to both `DAYS_I18N.tr[dayIndex].cases` and `DAYS_I18N.en[dayIndex].cases` (or add a new day object to both arrays):

```js
// Inside DAYS_I18N.tr[dayIndex].cases and DAYS_I18N.en[dayIndex].cases (matching id!)
{
  id: 'd2-c4',
  person: 'Maya',                // Must match an entry in CROP and assets/characters/<Name>/
  role: 'QA LEAD',
  unitBadge: 'K5 · 3.5 PEER REVIEWS',
  title: 'Checklist compliance',
  claim: '“Our peer review checklists are tailored per work product.”',
  dialogue: '“Here are the review logs for review.”',
  hint: 'Coordinator Clara: “Check whether defect escape data supports the meeting record.”',
  documents: [
    { type: 'meeting', title: '...', kind: '...', body: '...', foot: '...' },
    { type: 'tracking', title: '...', kind: '...', body: '...', foot: '...' }
  ],
  needsScan: true,
  scanDocument: {
    type: 'evidence',
    title: '...', kind: '...', body: '...', foot: '...'
  },
  finalCorrect: 'return',        // 'approve' | 'return'
  explanation: '...',
  basis: 'TMMi v2.0, 3.5 Peer Reviews, ...'
}
```

### 2. Add or Modify Case Cards
- Each scenario expects **2 or 3** entries in `documents` and an optional `scanDocument`, each typed as `'meeting'`, `'tracking'`, or `'evidence'`.
- To add a 4th card style, register it in both `CARD_TYPES_I18N.tr` and `CARD_TYPES_I18N.en` in `i18n.js`, then add matching `.doc-tab.card-<name>` and `.viewer-type-pill.card-<name>` styles in `style.css`.

### 3. Add UI Translations
1. Add the same key to `UI_TEXT.tr` and `UI_TEXT.en` in `i18n.js`:
   ```js
   myNewLabel: 'Yeni Etiket', // in UI_TEXT.tr
   myNewLabel: 'New Label',   // in UI_TEXT.en
   ```
2. Reference it in `index.html` using `data-i18n="myNewLabel"` (or `data-i18n-html`, `data-i18n-title`, `data-i18n-aria`, `data-i18n-placeholder`, `data-i18n-alt`), or dynamically in `game.js` with `t('myNewLabel', { count: 3 })`.

### 4. Modify Resource Costs & Scoring Rules
Edit `GAME_CONFIG` at the top of `game.js`:

```js
const GAME_CONFIG = {
  resources: {
    dailyWorkTime: 100,
    dailyScanCredits: 3,
    openDocTimeCost: 3,
    coordinatorHintTimeCost: 4,
    scanTimeCost: 14,
    decisionTimeCost: 10,
    dayStartMinutes: 8 * 60,  // 08:00
    dayEndMinutes: 17 * 60    // 17:00
  },
  scoring: {
    correctApprove: 10,
    correctReturn: 10,
    justifiedScan: 5,
    unnecessaryScan: -3,
    incorrectApprove: -15,
    incorrectReturn: -10
  }
};
```
*(If you change `100`, `3`, `14`, or point values shown in explanatory copy, also update the matching strings in `UI_TEXT.tr` / `UI_TEXT.en`.)*

### 5. Add New Character Sprites or Visual Assets
1. Place sprite sheets in `assets/characters/<CharacterName>/` (`idle.png`, `walk.png`, `waving.png`; grid size `168×248` frames across 8 direction rows matching `ROWS`).
2. Add the character's exact crop rectangle to `CROP` and include the name in the preload array in `game.js`:
   ```js
   // In game.js
   CROP.Elena = { x: 36, y: 72, w: 88, h: 140 };
   ['Maya', 'Victor', 'Rosa', 'Jade', 'Sam', 'Otto', 'Nina', 'Theo', 'Elena'].forEach(...);
   ```

### 6. Modify the File Route or UI Styling
- **File Route nodes & status icons:** Edit `renderRouteMap()` and `getPinIconForCase()` in `game.js`. Adjust safe-zone padding around the parchment artwork (`assets/map/v11/scroll-open/7.png`) via `.route-modal` in `style.css` (and `@media (max-width: 820px)` / `@media (max-width: 640px)`).
- **UI styling:** Edit `:root` CSS variables and component styles in `style.css`. Keep `.glass` / `.office-backdrop` / `.person-stage` / `.counter-ledge` z-index order intact to preserve the 3-layer inspection booth depth.

---

## Troubleshooting

- **Local HTTP port already in use:** Change the port in the Python server command (e.g., `py -m http.server 8080 --bind 127.0.0.1`) and open `http://127.0.0.1:8080/index.html`.
- **Action buttons (`Approve` / `Scan Evidence` / `Return`) stay disabled:** All currently displayed case cards on the desk must be clicked and read (`opened.size === currentCards().length`) before any verdict or scan is unlocked. `Scan Evidence` also requires `scanCredits > 0`, `remainingTime >= 14`, and an unscanned case.
- **Character portrait missing or blank canvas on a newly added scenario:** Ensure `person` in `DAYS_I18N` matches both the folder name under `assets/characters/` (case-sensitive on Linux/macOS/web hosts) and a key inside `CROP` in `game.js`.
- **Language switch shows fallback key names or Turkish leftovers:** Verify every new key exists in **both** `UI_TEXT.tr` and `UI_TEXT.en`, and every new case has matching IDs across `DAYS_I18N.tr` and `DAYS_I18N.en`. Run `node --check i18n.js` and `node --check game.js` to catch syntax errors early.
- **Language selection does not persist across reloads in private/incognito or strict `file://` profiles:** Some browsers isolate or block `localStorage` per `file://` page or in strict privacy mode. `getLang()` / `setLang()` catch storage errors safely and fall back to default `'tr'` without breaking gameplay; use the local HTTP server (Option B) if you want consistent origin persistence.
- **UI icons or animations fail to load:** Confirm all paths under `assets/` are intact and you opened `index.html` from the repository root rather than moving `index.html` into a subfolder alone.

---

## Asset Credits & Usage Notice

- **Office Characters — Basic Pack (Meru Stack):** `Maya`, `Victor`, `Rosa`, `Jade`, `Sam`, `Otto`, `Nina`, `Theo` (`walk`, `idle`, `waving`) and Coordinator `Clara` (`still`). Source: https://merustack.itch.io/office-characters
- **Office Desk — 3D Pixel Art Kit:** 3-layer inspection booth (`bookshelf`, `cork_board`, `filing_cabinet`, `inspection_counter`), desk tools (`desk_phone`, `sticky_notes`, `clipboard`, `rubber_stamp`), scan action icon (`document_scanner`), and station icons (`ring_binder`, `paper_shredder`).
- **HumblePixel Paper UI System:** 9-slice parchment panels, speech & hint containers, 20-frame stamp animation, Rulebook, and time-of-day medallions (`day-full-*`).
- **HumblePixel Pocket Inventory Series #2 (Pixel Map v1.1 & v1.2):** Parchment File Route scroll (`v1.1/scroll-open/0..7`, `scroll-closed`), status pins (`sign-active`, `sign-done`, `sign-return`, `dash-line`, `wax-seal`), and day progress bar.

> **Important:** Visual assets are bundled solely for running this interactive learning game. Do not redistribute raw asset packs separately.

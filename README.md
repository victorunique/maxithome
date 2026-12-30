# MindFlex - Cognitive Training Apps & Games Aggregator

MindFlex is a curated directory and aggregator platform that gathers classic cognitive training tools, puzzles, and interactive educational games. It aims to support human intelligence augmentation in the AI era by offering challenges focused on memory, language, mathematics, spatial reasoning, logic, and attention.

---

## 1. Project Background

In the age of rapid AI advancements, keeping cognitive faculties sharp and active is increasingly important. MindFlex provides users with a central, elegant, and modern interface to discover, bookmark, and launch local or external cognitive exercises and games.

---

## 2. Architecture Overview

MindFlex is built as a single-page application (SPA) with a server-side pre-rendering build step for SEO optimization.

- **Frontend Core**: React 19, TypeScript, and React Router Dom 7.
- **Styling**: Tailwind CSS v4 (configured via PostCSS with `@config`).
- **SEO & Pre-rendering**: Custom pre-render script (`scripts/prerender.js`) that outputs pre-populated static pages for all cognitive app detail views, skill category lists, and type filters to optimize page load speeds and search engine readability.
- **State Management & Persistence**: Local browser-based storage (LocalStorage) for bookmarking favorite applications.

---

## 3. Design Principles

- **Rich & Warm Aesthetics**: A curated off-white/dark theme built on warm hues (`hsl(36, ...)`), sleek layout, subtle micro-animations (framer-motion), and rounded containers to provide a premium, modern, and accessible user experience.
- **Accessibility (A11y)**: Built-in text scaling (Normal, Large, Extra Large), keyboard navigation support with high-contrast `:focus-visible` ring indicators, and screen reader-friendly labels.
- **Responsive Layout**: Fluid CSS Grid and Flexbox layouts optimized for mobile devices, tablets, and wide desktop screens.

---

## 4. Environment & Dependency Setup

The project uses `uv` for managing virtual environments and tool execution for test automation, and `npm` for Node.js package management.

### Python Environment (for Playwright Tests)
Ensure `uv` is installed on your system. Run the following commands:
```bash
# Create a virtual environment
uv venv

# Install Playwright and browser binaries
uv pip install playwright
uv run playwright install chromium
```

### Node.js Frontend Dependencies
```bash
npm install
```

---

## 5. Build Instructions

To compile the TypeScript code, generate the production bundles, and run the SEO pre-rendering step, run:
```bash
npm run build
```
This script runs three tasks sequentially:
1. `tsc -b`: Compiles TypeScript.
2. `vite build`: Packages assets into the `dist/` directory.
3. `npm run prerender`: Runs `scripts/prerender.js` to pre-generate HTML directories for SEO.

---

## 6. Testing Instructions

### Unit & Hook Tests
To run unit and custom React hook tests using Vitest:
```bash
npm run test
```

### End-to-End (E2E) Layout & UI Tests
To run end-to-end integration and layout tests via Playwright:
```bash
# Run general layout test
uv run python /Users/victorxu/.gemini/config/skills/webapp-testing/scripts/with_server.py --server "npm run dev" --port 5173 -- uv run python src/__tests__/e2e_layout_test.py

# Run footer layout & info refactoring test
uv run python /Users/victorxu/.gemini/config/skills/webapp-testing/scripts/with_server.py --server "npm run dev" --port 5173 -- uv run python src/__tests__/e2e_footer_test.py

# Run TalkDrill directory card and detail page test
uv run python /Users/victorxu/.gemini/config/skills/webapp-testing/scripts/with_server.py --server "npm run dev" --port 5173 -- uv run python src/__tests__/e2e_talkdrill_test.py

# Run XHerbert directory card, detail page, and screenshot carousel test
uv run python /Users/victorxu/.gemini/config/skills/webapp-testing/scripts/with_server.py --server "npm run dev" --port 5173 -- uv run python src/__tests__/e2e_xherbert_test.py

# Run Type Orbit directory card, detail page, and screenshot carousel test
uv run python /Users/victorxu/.gemini/config/skills/webapp-testing/scripts/with_server.py --server "npm run dev" --port 5173 -- uv run python src/__tests__/e2e_type_orbit_test.py

# Run Party Nest directory card, detail page, and screenshot carousel test
uv run python /Users/victorxu/.gemini/config/skills/webapp-testing/scripts/with_server.py --server "npm run dev" --port 5173 -- uv run python src/__tests__/e2e_party_nest_test.py

# Run Metronome search, filters, bookmarks, detail page, and screenshot carousel test
uv run python /Users/victorxu/.gemini/config/skills/webapp-testing/scripts/with_server.py --server "npm run dev" --port 5173 -- uv run python src/__tests__/e2e_metronome_test.py
```

The Metronome entry links to https://metronome.maxithome.com/ and describes V1.1.
Its three screenshots were captured from the live product on 2026-11-30: desktop
metronome, desktop 3:2 polyrhythm, and mobile landscape tempo controls. The SVG
catalog asset reuses the product favicon; directory cards use the Lucide Metronome
icon. The E2E test checks desktop/mobile layouts in light and dark themes. To test
a production preview, set `BASE_URL` to the preview server URL.

The catalogue includes a `4+` age filter for Maths Quest's younger pupils. See the
[app catalogue audit](docs/App-Catalog-Audit.md) for the December 3 snapshot of classifications,
source evidence, recommendation criteria, and verification limits.

[FamilyRoots](https://roots.maxithome.com/) requires a family passcode. Its
[source repository](https://github.com/victorunique/family-roots) includes
self-hosting instructions and the original `public/mark.svg` icon. The three
1600×900 screenshots were captured locally on 2026-12-16 using the web client
at `0e23df5` with fictional data for the family tree, bilingual relationship
lookup and family stories. No production family records were used.

[WordGlimpse](https://word.maxithome.com/) uses the original SVG icon from its
[source repository](https://github.com/victorunique/word-glimpse). The three
1600×900 screenshots were captured from the live game on 2026-12-20. They show
the Computer Science Daily Challenge with six words found, the illustrated
home screen with Quick Play and the saved Shamrock card in My Vocabulary.

[Comet Sudoku](https://sudoku.maxithome.com/) uses the original
[comet icon](https://github.com/victorunique/comet-sudoku/blob/main/public/favicon.svg).
The three 1600×900 screenshots were captured from the live game on 2026-12-18.
They show Easy 1 in progress, an explained hint in Medium 1 in dark mode,
and the Easy star map after completing seven puzzles.

[Gomoku Arena](https://gomoku.maxithome.com/) uses the inline SVG favicon from
its [source repository](https://github.com/victorunique/gomoku-arena/blob/main/index.html).
The three 1600×900 screenshots were captured from the live game on 2026-12-20.
They show a hint in a two-player game, the computer opponent settings and a
diagonal win from H8 to L12 on the new honey-coloured board.

[Jolly Blocks](https://jolly-blocks.maxithome.com/) uses the original
[512×512 app icon](https://github.com/victorunique/jolly-blocks/blob/main/public/icons/icon-512.png).
The first and third images show the start menu and How to play screen captured
from the live game on 2026-12-19. The second image is the game's
[desktop design preview](https://github.com/victorunique/jolly-blocks/blob/main/docs/assets/ui-ux/desktop.png).

[Orchard Chimes](https://orchard-chimes.maxithome.com/) uses the original
[512×512 app icon](https://github.com/victorunique/orchard-chimes/blob/main/public/assets/brand/icon-512.png).
The three 1280×720 screenshots were captured from the live game on 2026-12-20.
They show the main menu, Adventure Level 1 and the Wind Chime and Fruit Bomb
practice puzzle.

[Prism Rally](https://prism-rally.maxithome.com/) uses the original
[SVG app icon](https://github.com/victorunique/prism-rally/blob/main/public/assets/brand/mark.svg).
The three 1600×900 screenshots were captured from the live game on 2026-12-20.
They show a Quick Play turn with a blue 4 on the table, the home screen and
the first matching exercise in How to Play.

[ListCub](https://list.maxithome.com/) requires a shared family passcode. Its
[source repository](https://github.com/victorunique/list-cub) includes
self-hosting instructions on Cloudflare Workers and D1 and the original
`public/listcub.svg` icon. The three 1600×900 screenshots were captured locally
on 2026-12-30 with fictional family shopping data showing the Weekly Shop list
with local-first manual Sync, inline voice-note playback and a partial purchase,
the active 1-minute voice-note recording bar, and the Finish Shopping preview
with the option to clear unavailable items.

---

## 7. Deployment Instructions

Since the application is fully static, the deployment process involves serving the `dist/` folder.
1. Run `npm run build` to compile the production bundle.
2. Deploy the generated files inside `dist/` to any static hosting provider (e.g., GitHub Pages, Vercel, Netlify, or AWS S3).

---

## 8. Usage Examples

### Running the Development Server
To launch the hot-reloading development server locally:
```bash
npm run dev
```
Navigate to `http://localhost:5173` in your browser.

### Bookmarking a Cognitive Application
1. Browse the directory grid on the homepage.
2. Click the **Heart icon** in the top-right corner of any App Card.
3. Click the **Favorites Only** toggle in the navigation header to view only your saved exercises.

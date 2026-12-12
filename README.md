# Oppkjøring Trainer

Bilingual (English / Norwegian) Norwegian Class B driving test trainer — covering car familiarity, safety check, road rules, and interactive roundabout & road driving simulations.

## Project Structure

```
├── index.html                  # App shell
├── package.json                # Scripts & dev dependencies (Vite + Vitest)
├── vite.config.js              # Bundler configuration (outputs to dist/)
├── Dockerfile & nginx.conf     # Containerized static deployment
├── .github/workflows/ci.yml    # CI pipeline (test + build + artifact)
├── src/
│   ├── main.js                 # Bootstrap, router, event wiring, window.__sim
│   ├── styles/main.css         # Theme, layout, HUD, and picture-book styles
│   ├── core/                   # Utilities, localStorage/i18n/XP store, Web Audio, FX
│   ├── data/                   # Bilingual content banks (safety, theory, parts, faults, levels)
│   ├── ui/                     # Menu, modal, quiz, and car familiarity views
│   └── sim/                    # State, examiner, roundabout & road engines, Canvas renderer, HUD
└── tests/
    ├── harness/                # Headless DOM mock & simulation runner
    ├── unit/                   # Core & data integrity tests
    └── sim/                    # Headless autopilot & fault-detection tests
```

## Development

```bash
npm install
npm run dev      # Start Vite dev server at http://localhost:5173
npm run build    # Production bundle in dist/
npm run preview  # Preview production bundle locally
```

## Test & Simulation Harness

The project includes a headless simulation harness (`tests/harness/sim-harness.js`) that runs the roundabout and road physics/AI/examiner engines in Node via Vitest:

```bash
npm test         # Run all unit, data integrity, and simulation tests
npm run test:sim # Run only headless driving simulation tests
npm run test:unit
```

## Scaling Content

- **Add safety or theory questions**: Append entries to `src/data/safety.js` or `src/data/theory.js`.
- **Add car parts**: Append hotspots to `PARTS.cockpit` or `PARTS.engine` in `src/data/parts.js`.
- **Add driving levels**: Add level configs to `LEVELS` (and `SPEC`/`RCFG` for road scenarios) in `src/data/levels.js`.
- Data integrity tests in `tests/unit/data.test.js` automatically validate bilingual pairs, options, and fault references.

## Deployment

- **Static hosting** (Vercel, Netlify, Cloudflare Pages, GitHub Pages): build with `npm run build` and publish `dist/`.
- **Docker**:
  ```bash
  docker build -t oppkjoring-trainer .
  docker run -p 8080:80 oppkjoring-trainer
  ```

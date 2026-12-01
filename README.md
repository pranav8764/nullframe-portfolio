# Pranav’s Valley — portfolio

A two-city portfolio built with Next.js, React Three Fiber, and TypeScript.

- **`/` — The Valley:** the default 2026 edition. Eight project buildings and three workplace campuses, inspired by the miniature world of Silicon Valley's opening titles. Résumé-based content, public project sources, case studies, and a concise experience timeline.
- **`/classic` — Original city:** the preserved NullFrame portfolio, including its six-project cinematic campus and scroll tour.

## Run locally

```sh
npm install
npm run dev
```

Open [localhost:3000](http://localhost:3000). The city selector switches editions without overwriting either one.

## Checks

```sh
npm run typecheck
npm run build
npx playwright test --workers=1
```

Use `PLAYWRIGHT_CHANNEL=chrome npx playwright test --workers=1` to use installed Chrome instead of Playwright's bundled browser. The production build downloads the existing Google Fonts and therefore needs network access.

`tests/valley.spec.ts` checks all eleven stories, the two routes, résumé download, keyboard focus, reduced motion, no-WebGL fallback, and viewport overflow. `tests/visual-regression.spec.ts` preserves the original-city checks.

## Where to edit

| File | Purpose |
| --- | --- |
| `src/data/valley.ts` | New project/experience content, source notes, building types, and positions |
| `src/components/PortfolioExperience.tsx` | New page structure |
| `src/components/valley/ValleyScene.tsx` | Camera, environment, controls, fallback, and streets |
| `src/components/valley/ValleyBuildings.tsx` | Project and employer building geometry |
| `src/components/valley/CaseStudyDialog.tsx` | Shared project/experience details |
| `src/app/valley.css` | Scoped styling for the new edition |
| `src/components/ClassicPortfolioExperience.tsx` | Preserved original presentation |
| `src/data/profile.ts` and `projectCityConfig.ts` | Original-city content and configuration |
| `public/resume.pdf` | Current résumé |
| `public/resume-classic.pdf` | Previous edition's résumé |

See [the content audit](docs/portfolio-audit-2026-10-01.md) for research sources, removed repetition, claim corrections, and design rationale. The local typeface used for the 3D sign includes its original license in `public/fonts/helvetiker-bold.json`.

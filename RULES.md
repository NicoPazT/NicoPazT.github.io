# RULES.md

Personal profile site of Nicolás Paz Tralma, bilingual (Spanish at `/`, English at `/en/`), Astro 7 + React islands + Tailwind 4, deployed to GitHub Pages from `main`. Read `README.md` for structure and `PRODUCT.md` / `DESIGN.md` for product and visual rules.

## Working rules (agreed with the owner)

1. One step at a time; verify everything with real output. Never claim "it should work".
2. Before hard-to-reverse actions, show the plan and wait for an explicit OK: any `git push`, creating or changing GitHub repos or Pages settings, deleting files, writing outside the repo, installing anything globally, downloading binaries or third-party code (other than `npm install` of project dependencies).
3. Review `git status` and `git diff` with the owner before every commit. Small, descriptive commits.
4. If more than one reasonable design option exists, stop and ask. If something contradicts a prior decision, point it out.
5. Do not assume. Mark anything not verified with real output as NO VERIFICADO.
6. Never touch other repositories or local backups outside this project.

## Content rules

- Facts only from the CV, the papers or LinkedIn. Never invent figures, dates, achievements, skills or testimonials. New wording needs the owner's approval before publishing.
- Every visible string exists in both languages; the Zod schemas in `src/content.config.ts` fail the build otherwise.
- Never show the city of residence (only "Chile"), a phone, a contact form or an "open to work" badge. Cities appear only as conference venues.
- Never use the em dash character (U+2014) anywhere. A Playwright test checks the rendered pages.
- No analytics, cookies or visit counters. Dark mode only, no theme toggle.
- No SandiApp screenshots and no figures from the papers (including Pareto fronts).

## Design rules

- The only animation is the Pareto panel in the UTFSM entry (plays once, holds the final state, "Replay" button, reduced motion shows the final state). Everything else: hover and focus states only, no scroll animations.
- Tokens live in `src/styles/global.css` (`@theme`). Neutrals are only `slate-0`..`slate-8`; `ochre` is the single accent for figures, focus and the Pareto front.
- The design skill is impeccable 4.12.0 in `.claude/skills/impeccable` (no hooks). Run `.claude/skills/impeccable/scripts/impeccable context` once per session and read `reference/craft-floor.md` before UI edits.

## Commands

- `npm run dev`, `npm run build`, `npm run preview`
- `npm run verify` (astro check + ESLint + Prettier + build)
- `npm run test:e2e` (Playwright + axe; local runs use installed Google Chrome)
- Lighthouse mobile target: 95+ in all four categories.

## Adding content

- Project: one YAML file in `src/content/projects/` (see README).
- Publication: photos in `src/assets/conferences/`, one YAML in `src/content/publications/`, BibTeX from `curl -LH "Accept: application/x-bibtex" https://doi.org/<DOI>` copied as-is.

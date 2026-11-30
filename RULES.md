# RULES.md

Rules for working on this repository, for people and for Claude Code (which loads this file through `.claude/CLAUDE.md`).

Personal profile site of Nicolás Paz Tralma, bilingual (Spanish at `/`, English at `/en/`), Astro 7 + React islands + Tailwind 4, deployed to GitHub Pages from `main`. Read `README.md` for structure and commands, and `PRODUCT.md` / `DESIGN.md` for product and visual rules.

## Workflow (agreed with the owner)

1. One step at a time; verify everything with real output. Never claim "it should work".
2. Review `git status` and `git diff` with the owner before every commit. Small, descriptive commits.
3. No `git push`, no repository or GitHub Pages settings changes and no other action on GitHub without the owner's explicit OK.
4. Also ask before other hard-to-reverse actions: deleting files, writing outside the repo, installing anything globally, downloading binaries or third-party code (other than `npm install` of project dependencies).
5. If more than one reasonable design option exists, stop and ask. If something contradicts a prior decision, point it out.
6. Do not assume. Mark anything not verified with real output as NO VERIFICADO.
7. Never touch other repositories or local backups outside this project.

## Content

- Facts only from the CV, the papers or LinkedIn. Never invent figures, dates, achievements, skills or testimonials. New wording needs the owner's approval before publishing.
- Every visible string exists in Spanish and English; the Zod schemas in `src/content.config.ts` fail the build otherwise.
- Never show the city of residence (only "Chile"), a phone, a contact form or an "open to work" badge. Cities appear only as conference venues.
- Never use the em dash character (U+2014) anywhere. A Playwright test checks the rendered pages.
- No analytics, cookies or visit counters.
- No SandiApp screenshots and no figures from the papers (including Pareto fronts).
- CV PDFs keep their file names in `public/cv/` and carry no phone, address or other private data (text or metadata).

## Design

- Dark mode only, no theme toggle.
- The design skill is impeccable 4.12.0 in `.claude/skills/impeccable` (not versioned, used without hooks; see README to reinstall). Run `.claude/skills/impeccable/scripts/impeccable context` once per session and read `.claude/skills/impeccable/reference/craft-floor.md` before UI edits.
- Motion: the Pareto panel in About is the only animation (plays once when it enters the viewport, holds the final state, icon-only replay button; reduced motion shows the final state). The single approved exception is the ~200 ms cross-document fade when switching ES / EN, skipped with reduced motion. Everything else: hover and focus states only, no scroll animations.
- Tokens live in `src/styles/global.css` (`@theme`). Neutrals are only `slate-0`..`slate-8`; `ochre` is the single accent for figures, focus and the Pareto front.

## Quality

Before asking for a commit, all of these pass:

- `npm run verify` (astro check + ESLint + Prettier + build)
- `npm run test:e2e` (Playwright + axe, no violations)
- Lighthouse mobile 95+ in all four categories on `/` and `/en/` for visual or structural changes

## Adding content

- Project: one YAML file in `src/content/projects/` (see README).
- Publication: photos in `src/assets/conferences/` without metadata, one YAML in `src/content/publications/`, BibTeX from `curl -LH "Accept: application/x-bibtex" https://doi.org/<DOI>` copied as-is.

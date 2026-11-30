# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Astro (stable) with strict TypeScript, React only for interactive islands (Pareto panel, photo gallery), Tailwind CSS. Static site deployed to GitHub Pages (`https://nicopazt.github.io`, user site, no `base`) by GitHub Actions on every push to `main`. Chosen by the owner.

## Users

Primary: people reviewing Nicolás Paz Tralma's professional profile (recruiters, technical teams or colleagues, in Chile and abroad) who want to understand, in a few minutes, his experience, projects and research, and then contact him. They arrive from a LinkedIn profile or a CV link, on desktop or phone.

## Product Purpose

A bilingual (Spanish default, English at `/en/`) professional profile page for Nicolás Paz Tralma, Software Engineer, Computer Science Engineer and M.Sc. in Engineering Sciences. Success: a visitor understands what he has built and researched, trusts the evidence, downloads the CV in their language or opens LinkedIn, GitHub or email.

## Positioning

A software engineer with production backend work (Python, PostgreSQL, cloud) who also has peer-reviewed research in multi-objective optimization (NSGA-II, C/C++), presented in person at two 2025 conferences (Springer CCIS and IEEE). The combination of shipping software and rigorous experimental work is what the page must make legible.

## Operating Context

- Visitors scan: headline, current role, experience, projects, publications, contact.
- Language is detected from `navigator.languages` on first visit to `/` (English goes to `/en/`), with a persistent ES / EN switch (always in that order) that keeps the current section and fades for about 200 ms between the two documents.
- Content lives in Astro content collections with Zod schemas; adding a project means adding a file and pushing. The owner edits it himself with Claude Code.

## Capabilities and Constraints

- Sections, in order: Hero, About, Experience, Projects, Publications, Technical skills, Education, Recommendations, Contact. Spoken languages are one line in the hero (no Languages section). The top bar links Experience, Projects, Publications, Skills, Education and Contact.
- Publications render as LinkedIn-style posts with in-person conference photos (CSCI 2025: 4 landscape photos; JCC 2025: 2 portrait photos) and a "Publicado en" line instead of title and authors; side by side on desktop, one at a time on phones; carousel plus keyboard-accessible lightbox, "Paper" (DOI) and "Cite" (copies BibTeX) actions.
- One animation only: a small NSGA-II Pareto-front illustration in About (right of the text), plays once on entering view (~3 s), stays on its final state, has an icon-only replay button, respects `prefers-reduced-motion`, labeled as an illustration. The only other motion is the ES / EN fade.
- Contact: three buttons, Email (copies the address, mailto fallback), LinkedIn, GitHub. CV download per language in the hero.
- Forbidden: city of residence, phone, contact form, "open to work" badge, analytics, cookies, visit counter, light mode or theme toggle, SandiApp screenshots, paper figures (including Pareto fronts), the em dash character (U+2014) in any text.
- Responsive from 360 px. No scroll-triggered animations.

## Brand Commitments

- Name on the page: "Nicolás Paz Tralma".
- Headlines: ES "Ingeniero de Software · Ingeniero Civil Informático · Magíster en Ciencias de la Ingeniería Informática"; EN "Software Engineer · Computer Science Engineer · M.Sc. in Engineering Sciences".
- Voice: 100% professional, clear and concrete, first person in About. No hobbies or personal data.
- Visual constraints set by the owner: dark mode only, no pure black; a "dark and technical" base refined for a professional profile; a comfortable reading face plus a monospace used only as accent (dates, stack, labels); terminal aesthetics as a detail, never the theme; no neon, glows or loud gradients.

## Evidence on Hand

- CVs (ES and EN PDFs), LinkedIn export, two papers (CSCI 2025 DOI 10.1007/978-3-032-28457-0_26; JCC 2025 / SCCC 2025 DOI 10.1109/SCCC67219.2025.11420569).
- Figures from the CV only: views 16x lighter, ~10% fewer process errors, ~2 million-record PostgreSQL databases, 98% classifier accuracy, datasets up to 12,600 features, 2 publications in 2025.
- One real recommendation (Florencia Saavedra, Product Manager & Software Engineer Team Lead, role shown in English on both pages), Spanish original; English is a marked translation.
- Six conference photos and one profile photo (square crop from x=0, y=87, 1086 px).
- Absent and never to be fabricated: other testimonials, metrics, dates, skills beyond the approved list, project screenshots.

## Product Principles

1. Evidence before adjectives: every claim traces to the CV, the papers or LinkedIn.
2. Skimmable in two minutes, deep on demand: numbers and roles first, details one step away.
3. Engineer and researcher, one person: both halves get equal dignity.
4. Easy to maintain: a new project or publication is one content file per entry.
5. Quiet confidence: restraint in motion and decoration; the work carries the page.

## Accessibility & Inclusion

WCAG 2.2 AA: contrast, visible focus, full keyboard navigation (carousel and lightbox included, Esc closes), correct `lang` per page, skip link, bilingual alt text for every photo, screen-reader description of the Pareto illustration, reduced-motion support. Lighthouse mobile 95+ in all four categories.

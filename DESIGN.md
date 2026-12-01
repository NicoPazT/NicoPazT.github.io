---
name: Nicolás Paz Tralma
description: Bilingual professional profile of a software engineer and optimization researcher, set as a night lab notebook.
colors:
  slate-0: "oklch(0.175 0.018 252)"
  slate-1: "oklch(0.205 0.02 252)"
  slate-2: "oklch(0.24 0.022 252)"
  slate-3: "oklch(0.3 0.022 252)"
  slate-4: "oklch(0.4 0.02 252)"
  slate-5: "oklch(0.6 0.018 252)"
  slate-6: "oklch(0.76 0.015 252)"
  slate-7: "oklch(0.88 0.01 252)"
  slate-8: "oklch(0.96 0.006 252)"
  ochre: "oklch(0.83 0.12 82)"
  ochre-strong: "oklch(0.88 0.13 85)"
  ochre-wash: "oklch(0.83 0.12 82 / 0.12)"
typography:
  display:
    fontFamily: "Atkinson Hyperlegible Next, ui-sans-serif, system-ui, sans-serif"
    fontSize: "3.75rem"
    fontWeight: 700
    lineHeight: 1.05
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "Atkinson Hyperlegible Next, ui-sans-serif, system-ui, sans-serif"
    fontSize: "2rem"
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: "-0.01em"
  title:
    fontFamily: "Atkinson Hyperlegible Next, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.375rem"
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: "-0.01em"
  body-lead:
    fontFamily: "Atkinson Hyperlegible Next, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.65
  body:
    fontFamily: "Atkinson Hyperlegible Next, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.65
  label:
    fontFamily: "Chivo Mono, ui-monospace, Cascadia Mono, monospace"
    fontSize: "0.8125rem"
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: "0.01em"
  figure:
    fontFamily: "Chivo Mono, ui-monospace, Cascadia Mono, monospace"
    fontSize: "1.0625rem"
    fontWeight: 500
    fontFeature: "tnum"
rounded:
  hairline: "2px"
  sm: "3px"
  md: "6px"
spacing:
  gutter: "16px"
  gutter-wide: "24px"
  grid-cell: "24px"
  band: "28px"
  section: "48px"
  section-wide: "64px"
  entry: "48px"
  rail: "12rem"
  container: "72rem"
components:
  button:
    backgroundColor: "transparent"
    textColor: "{colors.slate-8}"
    rounded: "{rounded.sm}"
    padding: "8px 16px"
    height: "44px"
  button-hover:
    backgroundColor: "{colors.slate-1}"
  button-primary:
    backgroundColor: "{colors.ochre}"
    textColor: "{colors.slate-0}"
    rounded: "{rounded.sm}"
    padding: "8px 16px"
    height: "44px"
  button-primary-hover:
    backgroundColor: "{colors.ochre-strong}"
  button-sm:
    textColor: "{colors.slate-8}"
    rounded: "{rounded.sm}"
    padding: "4px 12px"
    height: "36px"
  chip:
    backgroundColor: "{colors.slate-1}"
    textColor: "{colors.slate-7}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: "2px 8px"
  card-post:
    backgroundColor: "{colors.slate-1}"
    textColor: "{colors.slate-7}"
    rounded: "{rounded.md}"
  card-inset:
    backgroundColor: "{colors.slate-0}"
    rounded: "{rounded.sm}"
    padding: "16px"
  nav-bar:
    backgroundColor: "{colors.slate-0}"
    textColor: "{colors.slate-6}"
    height: "56px"
  timeline-node:
    backgroundColor: "{colors.slate-0}"
    rounded: "{rounded.hairline}"
    size: "9px"
  timeline-node-current:
    backgroundColor: "{colors.ochre}"
    rounded: "{rounded.hairline}"
    size: "9px"
---

# Design System: Nicolás Paz Tralma

## Overview

**Creative North Star: "The Night Lab Notebook"**

The page is an engineer's lab notebook read at night. Every role, project and paper is a dated entry with its recorded result, so evidence reads before adjectives. The ground is a deep blue-graphite slate (never pure black), structure is drawn with one-pixel hairlines, and the only warm color on the page is an ochre ink reserved for recorded results: figures, focus, the current entry and the Pareto front.

Density is calm and editorial: a single 72rem column with generous section padding, long-form reading held to about 70 characters (40rem), and dates set apart in a left margin rail in a monospace face. Terminal aesthetics appear as a detail (mono dates, stack chips), never as the theme. A faint graph-paper grid marks the masthead and each section's heading band, like the printed rule of a notebook page; content areas below are plain ground.

The system is dark mode only by owner decision. There is no light theme and no theme toggle. It refuses the portfolio defaults of a hero banner, skill bars, neon or glow, loud gradients, and a grid of identical cards.

**Key Characteristics:**
- Nine-step blue-graphite slate ramp (0 to 8) as the only neutrals.
- One ochre "recorded result" ink, used sparingly.
- Atkinson Hyperlegible Next for reading and headings; Chivo Mono only for dates, stack, labels and figures.
- Graph-paper grid only in the masthead and section heading bands.
- 1px hairline rules, small radii (2px, 3px, 6px), flat surfaces.
- Dates in a left margin rail; Experience is one continuous timeline rule with square nodes.
- The Pareto figure is the only animation; the ES / EN switch adds a ~200 ms cross-document fade, the single approved exception.

## Colors

A cool, low-chroma graphite ramp at hue 252 with a single warm ochre accent at hue 82; all values are authored in OKLCH in `src/styles/global.css` and that is the canonical format.

### Primary
- **Recorded-Result Ochre** (ochre): figures in experience results, the hero title rule, the current-role timeline node, active carousel dot, quote marks, highlight bullets in Projects, skill group icons, the Pareto front line and front points, text selection, and the focus outline. Also fills the primary button ("Descargar CV" / "Download CV") and the skip link.
- **Strong Ochre** (ochre-strong): hover fill of the primary button only.
- **Ochre Wash** (ochre-wash): 12% tint defined for quiet ochre backgrounds; reserved, not a general surface.

### Neutral
- **Night Ground** (slate-0): page background, header (solid, no blur), photo stage, chips' parent ground.
- **Raised Sheet** (slate-1): post cards, the Pareto panel, chips, mobile menu panel, button hover fill.
- **Pressed Sheet** (slate-2): hover row in the mobile menu.
- **Hairline** (slate-3): every structural 1px rule (section borders, list dividers, card borders, timeline rule, chip border) and the graph-paper grid lines (at 45% alpha).
- **Strong Hairline** (slate-4): button borders, photo borders, link underlines at rest, quote attribution rule, scrollbar thumb.
- **Muted Ink** (slate-5): past timeline node borders, plain bullet dashes, inactive carousel dots, the inactive language in the ES / EN switch (4.8:1 on slate-0), chart axes.
- **Secondary Ink** (slate-6): mono labels, metadata, nav links at rest, captions, result labels.
- **Body Ink** (slate-7): default running text.
- **Heading Ink** (slate-8): headings, names, emphasized values, button text.

### Named Rules
**The Numbered Ramp Rule.** Neutrals come only from slate 0 to 8. No other gray, no pure black, no pure white.

**The Recorded Result Rule.** Ochre marks a result, the present, or focus. It never decorates a surface, a heading or a section band. If it is not a figure, the current state, the author, or an action that delivers the CV, it is not ochre.

**The Dark Only Rule.** The world has one theme. `color-scheme: dark` is set on the root; never add a light palette or a toggle.

## Typography

**Display Font:** Atkinson Hyperlegible Next (with ui-sans-serif, system-ui, sans-serif), self-hosted variable woff2, weights 200 to 800, latin and latin-ext subsets in `public/fonts/`.
**Body Font:** Atkinson Hyperlegible Next.
**Label/Mono Font:** Chivo Mono (with ui-monospace, Cascadia Mono, monospace), weights 400 and 500, latin subset only, self-hosted from the `@fontsource/chivo-mono` package (bundled into `/_astro/`, nothing loaded from Google Fonts). It is the only monospace on the site: Experience and Education dates and locations, the Projects context line under each title (type and period, same style as the Experience date line), the event line of each publication post (event, city and dates, same style), section notes, labels and status messages, the footer, chips (stack and skills), Experience result figures, the ES / EN switch (500), the Pareto panel header and annotations, the gallery and publications counters, the 404 numerals and the BibTeX fallback block. The Open Graph images draw their URL line with the same Chivo Mono 400 (`scripts/make-og.py` reads it from `node_modules/@fontsource/chivo-mono`).

**Character:** A legibility-first humanist sans carries every sentence and heading; a crisp grotesque mono appears only where a notebook would write a measurement: dates, stack, figures, counters, labels.

### Hierarchy
- **Display** (700, 2.5rem mobile and 3.75rem from 640px, line-height 1.05, tracking -0.025em): the name in the masthead only.
- **Headline** (700, 1.75rem mobile and 2rem from 640px, line-height 1.15, tracking -0.01em): section titles inside the grid heading band.
- **Title** (700, 1.25rem to 1.375rem): entry titles (roles, projects, degrees). The hero titles list uses 600 at 1.125rem to 1.25rem.
- **Body lead** (400, 1.125rem, 1.65): hero summary and About.
- **Body** (400, 1.0625rem, 1.65): running text, held to 40rem (about 70 to 75 characters in this face; 68ch measured ~95); secondary metadata at 0.9375rem (current role, spoken languages, post meta and "Publicado en" line).
- **Label** (mono 400, 0.8125rem, tracking 0.01em, slate-6): dates in the margin rail, locations, section notes, status messages, the publications counter, footer.
- **Figure** (mono 500, tabular numerals, ochre): recorded numbers in Experience results.

Headings use `text-wrap: balance`; paragraphs and list items use `text-wrap: pretty`.

### Named Rules
**The Mono Is Measurement Rule.** Mono is for dates, stack, figures and labels. Never set a sentence, heading or paragraph in mono.

**The Tabular Figures Rule.** Any number that can be compared (dates, results, counters) uses tabular numerals.

## Layout

One centered column, max width 72rem, with a 16px side gutter that widens to 24px from 640px. Every section opens with a full-bleed heading band (graph-paper field, 28px vertical padding, hairline below) followed by a body with 48px vertical padding (64px from 768px). Sections are separated by a hairline.

The masthead is a two-column grid from 768px (text left, square profile photo right at 320px, 160px and placed first on mobile). Experience and Education use a two-column grid from 768px: a 12rem right-aligned date rail and the entry column; on mobile the date and location move inside the entry, above the title, so the timeline rule stays unbroken. About is text left and the Pareto panel right (26rem) from 1024px; below that the panel follows the text. Projects use a 19rem header column (title, period, stack chips) beside the body from 1024px. Skills use a 16rem term column. Publications are a horizontal lane: two posts side by side and equal height from 768px; on phones one post at a time with scroll-snap, a mono "1 de 2" counter and prev/next buttons (smooth scrolling only without reduced motion); with more than two posts the buttons also appear on desktop.

Section order: Hero, About, Experience, Projects, Publications, Skills, Education, Recommendations, Contact.

Breakpoints are Tailwind defaults (640, 768, 1024, 1280, 1536). The section nav (Experience, Projects, Publications, Skills, Education, Contact) appears inline from 1024px, after the name; below that a "Secciones" / "Sections" disclosure (icon-only under 640px) holds the links. The page works from 360px with no horizontal scroll. Scroll offset for anchors is 4.5rem to clear the 56px sticky bar.

**The Margin Rail Rule.** Dates live in the left rail, mono, right-aligned against the timeline. They never sit inline after a title on desktop.

## Elevation & Depth

Flat by construction. Depth comes from tonal steps (slate-0 ground, slate-1 raised sheet, slate-0 inset inside a sheet) and 1px hairlines, not shadows. The single shadow is the floating mobile menu panel, which needs to separate from content it overlaps. The lightbox uses a near-opaque deep slate overlay rather than a shadow.

### Shadow Vocabulary
- **Menu float** (`box-shadow: 0 12px 32px -8px oklch(0.1 0.02 252 / 0.7)`): the mobile navigation dropdown only.

### Named Rules
**The Hairline Not Shadow Rule.** Separate with a 1px slate-3 rule or a tonal step. Never add glows, colored shadows or blurs to cards.

## Shapes

Small, precise corners: 2px for the timeline nodes and the focus outline, 3px for buttons, chips, insets, avatars and icon tiles, 6px for cards, the profile photo, the Pareto panel and the mobile menu. Borders are always 1px. Bullets are drawn as short horizontal ticks (10px by 1px) rather than dots: slate-5 in Experience, ochre in Projects highlights. The Experience timeline is one unbroken vertical 1px rule with 9px square nodes centered on it; the current role's node is filled ochre, past roles are hollow with a slate-5 border. The one rounded-full exception is the carousel position indicator (dot, widening to a 20px ochre pill when active).

The graph-paper field is a 24px square grid of 1px slate-3 lines at 45% alpha on slate-0, used only in the masthead and section heading bands (and as the plot grid inside the Pareto figure).

**The Grid Belongs To Headings Rule.** The graph-paper field marks the masthead and each section heading band, nothing else. The detector's "decorative grid-line background" advisory is an intentional part of this world, scoped to those bands; do not remove it and do not spread it to content areas.

## Components

### Buttons
Quiet, instrument-like, outlined by default.
- **Shape:** gently squared (3px radius), 1px border, 44px minimum height, icon plus label with 8px gap.
- **Default:** transparent, slate-4 border, slate-8 text, weight 600 at 0.9375rem.
- **Primary:** ochre fill and border with slate-0 text. Reserved for the CV download.
- **Hover / Focus:** default hover lifts the border to slate-6 and fills slate-1; primary hover moves to ochre-strong. Transitions are 150ms ease on color properties only. Focus is the global 2px ochre outline with 3px offset.
- **Small:** 36px minimum height, 4px 12px padding, 0.875rem; used for card actions, carousel arrows and the publications prev/next buttons.
- **Email:** a default button that copies the address on click and reads "Copiado" / "Copied" for about 2 s (aria-live); without JavaScript or clipboard access it is a plain mailto: link. Used in the hero and in Contact.

### Chips
- **Style:** mono label size, slate-1 fill, slate-3 hairline border, slate-7 text, 3px radius.
- **State:** static; chips list stack and skills, they are not filters.

### Cards / Containers
- **Publication post:** LinkedIn-style. 6px radius, slate-1 sheet, slate-3 border; header with 48px avatar, name and event line (mono label, the same style as the Experience date line); the post text; one "Publicado en" / "Published by" line in slate-6; the photo carousel pinned to the bottom so posts share a height; and a footer row with "Paper" and "Citar" above a hairline. The paper title is a screen-reader-only heading; no visible title, author list or DOI text.
- **Shadow Strategy:** none (see Elevation & Depth).
- **Projects:** not cards. Entries are rows separated by hairlines (`divide-y` in slate-3) with 40px vertical padding.

### Navigation
- **Sticky bar:** 56px, solid slate-0, hairline below. Left: the name "Nicolás Paz Tralma" (sans 600, slate-8, no underline), a link to the top of the page (on the 404, to the home page, and nothing else in the bar); then the section links; language switch on the right. From 360px the name, the menu and "ES / EN" fit without horizontal scroll.
- **Links:** 0.9375rem, slate-6 at rest, slate-8 on hover, no underline. Shown inline from 1024px (where name, six links and the switch fit in both languages); below, a "Secciones" disclosure button (hairline border, 44px, icon-only below 640px with the accessible name "Secciones" / "Sections") opens a 240px slate-1 panel with the menu float shadow; it closes on a link, Esc (returning focus), focus leaving it or a tap outside.
- **Language switch:** always "ES / EN" in that order on both pages, mono 500 at 0.875rem, two links with 44px targets. The current language is slate-8 with `aria-current="page"`; the other is slate-5 and turns slate-8 on hover. It keeps the current section (same ids in both languages), stores the preference, and fades between documents for about 200 ms with native cross-document View Transitions; other navigations, modifier clicks and reduced motion skip the fade.
- **Body links:** underlined with a 1px slate-4 underline at 0.22em offset that turns ochre on hover.

### Experience Timeline (signature)
A continuous dated record: date rail (mono, tabular) on the left, one 1px slate-3 vertical rule, square nodes, entry title, company, recorded results (ochre mono figure plus slate-6 label), and tick-bulleted text held to 40rem.

### Pareto Panel (signature, the only animation)
A small NSGA-II illustration in the right column of About: slate-1 panel, 6px radius, mono header "NSGA-II · Ilustración" with an icon-only replay button on the right (32px, aria-label "Repetir animación"), internal graph-paper plot grid, slate-5 axes, hollow slate population points that converge, an ochre front line and filled ochre front points, and one leader-line annotation pinned to a front point. It plays once (about 3 s, exponential ease out) when it enters view, then holds its final state. With `prefers-reduced-motion: reduce` it renders the final state and hides the replay button. A screen-reader-only caption says it is an illustration with synthetic data; there is no visible caption or generation counter.

### Photo Gallery and Lightbox
Carousel inside each post: slate-0 stage with the same 4:3 frame in every post, `object-fit: contain` (never cropped); photos change only with the arrows or dots, mono tabular position counter, small arrow buttons, dot indicators. Clicking opens a native dialog lightbox on deep slate (oklch 0.13 0.015 252 at 97%) with a darker backdrop; arrow keys navigate, Esc closes and focus returns to the opener.

### Recommendation
Section "Recomendaciones" / "Recommendations", just before Contact. A pull quote at 1.375rem to 1.625rem, weight 600, slate-8, left-aligned on phones and justified from 640px, with automatic hyphenation (`hyphens: auto`, `lang` of the quote), with ochre curly quote marks (the opening one hung), and an attribution block set off by a 1px slate-4 left rule. The recommender's role is shown in the language it was written in (Florencia Saavedra: "Product Manager & Software Engineer Team Lead" on both pages).

## Do's and Don'ts

### Do:
- **Do** take every neutral from the slate 0 to 8 ramp and every accent from the ochre tokens.
- **Do** use ochre only for recorded results, the current state, the author's name, focus and the CV action.
- **Do** draw structure with 1px slate-3 hairlines and keep radii at 2px, 3px or 6px.
- **Do** put dates in the mono left margin rail with tabular numerals.
- **Do** keep the graph-paper grid to the masthead and section heading bands; it is intentional there.
- **Do** keep running text at 40rem and body size 1.0625rem with 1.65 line-height.
- **Do** give every interactive element hover and visible focus (2px ochre outline, 3px offset) and a 44px target where it is a primary control.
- **Do** show the final state of any figure under `prefers-reduced-motion`.

### Don't:
- **Don't** add a light theme, a theme toggle, or pure black or pure white.
- **Don't** animate anything other than the Pareto panel and the ES / EN fade: no scroll-triggered reveals, no entrance animations; hover and focus transitions only.
- **Don't** use neon, glows, loud gradients or card shadows.
- **Don't** set sentences or headings in the mono face.
- **Don't** use skill bars, a hero banner, or a grid of identical cards.
- **Don't** write the em dash character (U+2014) anywhere, in copy or code comments; use commas, colons, parentheses or a spaced hyphen.

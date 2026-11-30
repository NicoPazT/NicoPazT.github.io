# nicopazt.github.io

Página personal de Nicolás Paz Tralma, en español (`/`) e inglés (`/en/`).
Sitio en vivo: <https://nicopazt.github.io>

Las reglas del proyecto (contenido, diseño, calidad y flujo de trabajo) están en [`RULES.md`](RULES.md). `.claude/CLAUDE.md` solo las importa para que Claude Code las cargue en cada sesión.

## Stack

- [Astro](https://astro.build) 7 con TypeScript estricto. Todo es HTML estático salvo dos islas React: el panel del frente de Pareto (`src/components/ParetoPanel.tsx`) y la galería de fotos de cada publicación (`src/components/Gallery.tsx`).
- Tailwind CSS 4. Los tokens de diseño están en `src/styles/global.css` (`@theme`) y documentados en `DESIGN.md`.
- Contenido en colecciones de Astro con esquemas Zod (`src/content.config.ts`).
- Calidad: `astro check`, ESLint, Prettier, Playwright + axe, Lighthouse.
- Despliegue: GitHub Actions (`.github/workflows/deploy.yml`) publica en GitHub Pages en cada push a `main`.

## Comandos

```bash
npm install          # dependencias
npm run dev          # servidor de desarrollo en http://localhost:4321
npm run build        # genera dist/
npm run preview      # sirve dist/
npm run verify       # astro check + lint + formato + build
npm run test:e2e     # Playwright (usa Google Chrome instalado en local)
```

Lighthouse en móvil (con `npm run preview` corriendo):

```bash
CHROME_PATH="/c/Program Files/Google/Chrome/Application/chrome.exe" npx lighthouse http://localhost:4321/ --only-categories=performance,accessibility,best-practices,seo --view
```

## Cómo está organizado el contenido

Cada texto visible tiene sus dos idiomas en el mismo archivo (`es:` y `en:`). Si falta uno, o falta un campo obligatorio, **el build falla** con un mensaje que indica el archivo y el campo.

| Qué | Dónde |
|---|---|
| Nombre, titulares, resumen, cifras, enlaces, CV | `src/content/profile.yaml` |
| Experiencia (una entrada por archivo) | `src/content/experience/*.yaml` |
| Proyectos (uno por archivo) | `src/content/projects/*.yaml` |
| Publicaciones (una por archivo, con fotos) | `src/content/publications/*.yaml` |
| Educación | `src/content/education/*.yaml` |
| Habilidades | `src/content/skills.yaml` |
| Idiomas | `src/content/languages.yaml` |
| Recomendaciones | `src/content/recommendations/*.yaml` |
| Textos de la interfaz (menú, botones) | `src/i18n/ui.ts` |
| CVs en PDF | `public/cv/` |

## Agregar un proyecto

1. Crea `src/content/projects/04-mi-proyecto.yaml` (el número solo ordena los archivos; el orden en la página lo da `order`):

   ```yaml
   order: 4
   title:
     es: Nombre del proyecto
     en: Project name
   period:            # opcional
     es: 2026
     en: 2026
   summary:
     es: Qué hace y por qué importa, en 2 o 3 frases.
     en: What it does and why it matters, in 2 or 3 sentences.
   role:
     es: Qué hice yo.
     en: What I did.
   highlights:
     es:
       - Un resultado concreto y verificable.
     en:
       - One concrete, verifiable result.
   stack:
     es: [Python, FastAPI]
     en: [Python, FastAPI]
   links:             # opcional
     - label: { es: Repositorio, en: Repository }
       href: https://github.com/NicoPazT/mi-proyecto
   ```

2. Revisa en local: `npm run dev` y abre `/` y `/en/`.
3. `npm run verify` y `npm run test:e2e`.
4. Commit y push a `main`: GitHub Actions prueba y publica.

Si un texto contiene `: ` (dos puntos y espacio), ponlo entre comillas dobles para que el YAML sea válido.

## Agregar una publicación

1. Copia las fotos a `src/assets/conferences/` (JPEG; si pesan más de ~2000 px de lado, redúcelas antes). Astro genera AVIF y WebP en varios tamaños.
2. Crea `src/content/publications/AAAA-MM-evento.yaml` tomando como modelo `2025-12-csci.yaml`: fecha, evento, ciudad, fechas, texto del post, título, autores, `me` (tu nombre tal como aparece en el paper), publicación, DOI, BibTeX y fotos con `alt` en ambos idiomas.
3. El BibTeX se obtiene de los metadatos oficiales del DOI, sin completarlo a mano:

   ```bash
   curl -LH "Accept: application/x-bibtex" https://doi.org/<DOI>
   ```

4. Las publicaciones se ordenan solas por fecha, de la más reciente a la más antigua.

## Reglas de contenido

- Tono profesional, sin datos personales: nunca ciudad de residencia, teléfono, formulario ni indicador de "abierto a oportunidades".
- Sin cifras, logros, habilidades ni testimonios que no estén respaldados por el CV, los papers o LinkedIn.
- No usar el guion largo (U+2014); una prueba de Playwright lo verifica.
- Sin analítica ni cookies. Solo modo oscuro.

## Imágenes Open Graph

`public/og/og-es.png` y `og-en.png` se generan con `python -I scripts/make-og.py` (Pillow). Vuelve a ejecutarlo si cambian el nombre, los titulares o la foto.

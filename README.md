# nicopazt.github.io

Página profesional de Nicolás Paz Tralma, en español (`/`) e inglés (`/en/`): experiencia, proyectos, publicaciones, habilidades, educación, recomendaciones y contacto, con descarga del CV en cada idioma.

Sitio en vivo: <https://nicopazt.github.io>

Las reglas del proyecto (contenido, diseño, calidad y flujo de trabajo) están en [`RULES.md`](RULES.md). `.claude/CLAUDE.md` solo las importa para que Claude Code las cargue en cada sesión. El producto y el sistema visual están descritos en [`PRODUCT.md`](PRODUCT.md) y [`DESIGN.md`](DESIGN.md).

## Stack

- [Astro](https://astro.build) 7 con TypeScript estricto. Todo es HTML estático salvo dos islas React: el panel del frente de Pareto (`src/components/ParetoPanel.tsx`) y la galería de fotos de cada publicación (`src/components/Gallery.tsx`).
- Tailwind CSS 4. Los tokens de diseño están en `src/styles/global.css` (`@theme`).
- Contenido en colecciones de Astro con esquemas Zod (`src/content.config.ts`).
- Calidad: `astro check`, ESLint, Prettier, Playwright + axe y Lighthouse.
- Despliegue: GitHub Actions en GitHub Pages.

## Correr y probar

Requiere Node 24 (`.nvmrc`).

```bash
npm install          # dependencias
npm run dev          # servidor de desarrollo en http://localhost:4321
npm run build        # genera dist/
npm run preview      # sirve dist/ en http://localhost:4321
npm run verify       # astro check + ESLint + Prettier + build
npm run test:e2e     # Playwright + axe (en local usa Google Chrome instalado)
```

Los tests levantan `npm run preview` solos si no hay un servidor en el puerto 4321, así que conviene correr `npm run build` antes.

Lighthouse en móvil (con `npm run preview` corriendo; meta: 95 o más en las cuatro categorías):

```bash
CHROME_PATH="/c/Program Files/Google/Chrome/Application/chrome.exe" npx lighthouse http://localhost:4321/ --only-categories=performance,accessibility,best-practices,seo --view
```

## Dónde está el contenido

Cada texto visible tiene sus dos idiomas en el mismo archivo (`es:` y `en:`). Si falta uno, o falta un campo obligatorio, **el build falla** y el mensaje indica el archivo y el campo.

| Qué | Dónde |
|---|---|
| Nombre, titulares, cargo actual, frase, idiomas, Sobre mí, enlaces, CV | `src/content/profile.yaml` |
| Experiencia (una entrada por archivo) | `src/content/experience/*.yaml` |
| Proyectos (uno por archivo) | `src/content/projects/*.yaml` |
| Publicaciones (una por archivo, con fotos) | `src/content/publications/*.yaml` |
| Educación | `src/content/education/*.yaml` |
| Habilidades | `src/content/skills.yaml` |
| Recomendaciones | `src/content/recommendations/*.yaml` |
| Textos de la interfaz (menú, botones, panel) | `src/i18n/ui.ts` |
| CV en PDF | `public/cv/` |

Si un texto contiene `: ` (dos puntos y espacio), ponlo entre comillas dobles para que el YAML sea válido.

## Agregar un proyecto

1. Crea `src/content/projects/04-mi-proyecto.yaml`. El número del archivo solo ordena la carpeta; el orden en la página lo da `order`.

   ```yaml
   order: 4
   title:
     es: Nombre del proyecto
     en: Project name
   period: # opcional
     es: Proyecto personal · mar. 2026 - jun. 2026
     en: Personal project · Mar. 2026 - Jun. 2026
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
   links: # opcional
     - label: { es: Repositorio, en: Repository }
       href: https://github.com/NicoPazT/mi-proyecto
   ```

2. Revisa en local con `npm run dev`, en `/` y en `/en/`.
3. Corre `npm run verify` y `npm run test:e2e`.
4. Haz commit y push a `main` (ver "Cómo se publica").

## Agregar una publicación

1. Copia las fotos a `src/assets/conferences/` en JPEG. Si el lado mayor supera 2400 px, redúcela antes y quítale los metadatos (EXIF y GPS). Astro genera AVIF y WebP en varios tamaños.
2. Crea `src/content/publications/AAAA-MM-evento.yaml` tomando como modelo `2025-12-csci.yaml`:

   ```yaml
   date: 2026-05-20
   eventShort: EVENTO 2026
   city:
     es: Ciudad, País
     en: City, Country
   dates:
     es: 20 al 22 de mayo de 2026
     en: May 20-22, 2026
   post:
     es: Texto del post en primera persona.
     en: Post text in the first person.
   publishedIn:
     es: Publicado en Editorial (serie, vol. N)
     en: Published by Publisher (series, vol. N)
   title: Título exacto del paper (no se muestra; lo usan los lectores de pantalla)
   doi: 10.xxxx/xxxxx
   bibtex: |-
     (pega aquí el BibTeX tal como lo entrega el DOI)
   photos:
     - src: ../../assets/conferences/evento1.jpg
       alt:
         es: Qué se ve en la foto.
         en: What the photo shows.
   ```

3. El BibTeX se obtiene de los metadatos oficiales del DOI y se copia sin editarlo:

   ```bash
   curl -LH "Accept: application/x-bibtex" https://doi.org/<DOI>
   ```

4. Las publicaciones se ordenan solas por fecha, de la más reciente a la más antigua. Con más de dos, aparecen flechas para avanzar.

## Actualizar los CV

Reemplaza `public/cv/Nicolas_Paz_Tralma_CV_ES.pdf` o `public/cv/Nicolas_Paz_Tralma_CV_EN.pdf` por la nueva versión con **el mismo nombre**, para no romper los enlaces. Antes de hacer commit revisa que el PDF no tenga teléfono, dirección ni otros datos privados, ni en el texto ni en los metadatos. Los tests comprueban que cada idioma descargue su PDF.

## Cómo se publica

1. Haz commit y push a `main`.
2. GitHub Actions (`.github/workflows/deploy.yml`) corre `astro check`, ESLint, Prettier, el build y Playwright. Si algo falla, no se publica.
3. Si todo pasa, construye el sitio y lo despliega en GitHub Pages (con la opción "GitHub Actions" como origen de Pages).

Los pull requests corren las mismas pruebas, pero no publican.

## Imágenes Open Graph

`public/og/og-es.png`, `og-en.png` y `profile.jpg` se generan con `python -I scripts/make-og.py` (requiere Pillow y haber corrido `npm install`, porque la línea de la URL usa Chivo Mono 400 desde `node_modules/@fontsource/chivo-mono`). Vuelve a ejecutarlo si cambian el nombre, los titulares o la foto.

## Reinstalar impeccable (herramienta de diseño)

El diseño se trabaja con la skill [impeccable](https://github.com/pbakaus/impeccable) v4.12.0, en `.claude/skills/impeccable`. Es una herramienta de desarrollo con licencia Apache-2.0 y no se versiona en este repo (`.gitignore`). Para reinstalarla en el commit fijado, desde la raíz del proyecto:

```bash
git clone --filter=blob:none --no-checkout https://github.com/pbakaus/impeccable.git /tmp/impeccable
git -C /tmp/impeccable sparse-checkout set --no-cone '.claude/skills/impeccable/*'
git -C /tmp/impeccable -c core.hooksPath=/dev/null checkout 89dd7ea1627fa5a68fc528212293fa9e46ee8972
mkdir -p .claude/skills
cp -r /tmp/impeccable/.claude/skills/impeccable .claude/skills/
rm -rf /tmp/impeccable
```

Se usa sin hooks. El motor se descarga la primera vez que se ejecuta `.claude/skills/impeccable/scripts/impeccable` y se verifica contra `scripts/engine-checksums.txt`.

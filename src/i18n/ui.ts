export const languages = { es: "Español", en: "English" } as const;
export type Lang = keyof typeof languages;
export const defaultLang: Lang = "es";

/** Section ids are shared by both languages so the ES/EN switch keeps the reader's place. */
export const sectionIds = [
  "about",
  "experience",
  "projects",
  "publications",
  "skills",
  "education",
  "recommendations",
  "contact",
] as const;

/** Sections linked from the top bar (About and Recommendations are reached by scrolling). */
export const navIds = [
  "experience",
  "projects",
  "publications",
  "skills",
  "education",
  "contact",
] as const satisfies readonly SectionId[];
export type SectionId = (typeof sectionIds)[number];

const es = {
  "meta.title": "Nicolás Paz Tralma · Ingeniero de Software",
  "meta.description":
    "Desarrollo servicios backend e integro inteligencia artificial en aplicaciones, con experiencia en investigación sobre optimización.",
  "meta.ogAlt": "Nicolás Paz Tralma, Ingeniero de Software",
  skip: "Saltar al contenido",
  "nav.label": "Secciones",
  "nav.menu": "Secciones",
  "nav.skills": "Habilidades",
  "lang.label": "Idioma",
  "lang.es": "Español",
  "lang.en": "English",
  "section.about": "Sobre mí",
  "section.experience": "Experiencia",
  "section.recommendations": "Recomendaciones",
  "section.projects": "Proyectos",
  "section.publications": "Publicaciones",
  "section.skills": "Habilidades técnicas",
  "section.education": "Educación",
  "section.contact": "Contacto",
  "hero.cv": "Descargar CV",
  "hero.cvNote": "PDF en español",
  "hero.photoAlt": "Retrato de Nicolás Paz Tralma",
  "exp.present": "actualidad",
  "exp.results": "Resultados",
  "rec.translated": "",
  "rec.on": "Recomendación en LinkedIn",
  "proj.role": "Mi rol",
  "proj.stack": "Stack",
  "proj.links": "Enlaces",
  "pub.intro": "Artículos que presenté en persona en conferencias.",
  "pub.orcid": "Perfil ORCID",
  "pub.paper": "Paper",
  "pub.cite": "Citar",
  "pub.copied": "BibTeX copiado",
  "pub.copyFail": "No se pudo copiar. Selecciona el texto manualmente.",
  "pub.presented": "Presentado en persona",
  "pub.prev": "Publicación anterior",
  "pub.next": "Publicación siguiente",
  "gallery.prev": "Foto anterior",
  "gallery.next": "Foto siguiente",
  "gallery.open": "Ampliar foto",
  "gallery.close": "Cerrar visor",
  "gallery.of": "de",
  "gallery.photos": "Fotos",
  "gallery.goto": "Ir a la foto",
  "pareto.title": "Cómo NSGA-II acerca una población al frente de Pareto",
  "pareto.x": "Características seleccionadas",
  "pareto.y": "Error de clasificación",
  "pareto.min": "minimizar",
  "pareto.front": "Frente de Pareto",
  "pareto.label": "NSGA-II · Ilustración",
  "pareto.replay": "Repetir animación",
  "pareto.caption":
    "Ilustración, no resultados reales. Cada punto es un subconjunto de características; ambos objetivos se minimizan.",
  "pareto.desc":
    "Diagrama de dispersión ilustrativo. El eje horizontal es la cantidad de características seleccionadas y el vertical el error de clasificación, ambos a minimizar. Una población de soluciones parte dispersa y, a lo largo de las generaciones, se desplaza hacia abajo y a la izquierda hasta formar una curva: el frente de Pareto, donde no se puede reducir un objetivo sin empeorar el otro.",
  "contact.email": "Correo",
  "contact.copied": "Copiado",
  "404.title": "Página no encontrada",
  "404.body": "La dirección no existe o cambió.",
  "404.home": "Ir al inicio",
  external: "(se abre en otra pestaña)",
} as const;

export type UiKey = keyof typeof es;

const en: Record<UiKey, string> = {
  "meta.title": "Nicolás Paz Tralma · Software Engineer",
  "meta.description":
    "I build backend services and integrate artificial intelligence into applications, with research experience in optimization.",
  "meta.ogAlt": "Nicolás Paz Tralma, Software Engineer",
  skip: "Skip to content",
  "nav.label": "Sections",
  "nav.menu": "Sections",
  "nav.skills": "Skills",
  "lang.label": "Language",
  "lang.es": "Español",
  "lang.en": "English",
  "section.about": "About me",
  "section.experience": "Experience",
  "section.recommendations": "Recommendations",
  "section.projects": "Projects",
  "section.publications": "Publications",
  "section.skills": "Technical skills",
  "section.education": "Education",
  "section.contact": "Contact",
  "hero.cv": "Download CV",
  "hero.cvNote": "PDF in English",
  "hero.photoAlt": "Portrait of Nicolás Paz Tralma",
  "exp.present": "Present",
  "exp.results": "Results",
  "rec.translated": "Translated from Spanish",
  "rec.on": "Recommendation on LinkedIn",
  "proj.role": "My role",
  "proj.stack": "Stack",
  "proj.links": "Links",
  "pub.intro": "Papers I presented in person at conferences.",
  "pub.orcid": "ORCID profile",
  "pub.paper": "Paper",
  "pub.cite": "Cite",
  "pub.copied": "BibTeX copied",
  "pub.copyFail": "Could not copy. Select the text manually.",
  "pub.presented": "Presented in person",
  "pub.prev": "Previous publication",
  "pub.next": "Next publication",
  "gallery.prev": "Previous photo",
  "gallery.next": "Next photo",
  "gallery.open": "Enlarge photo",
  "gallery.close": "Close viewer",
  "gallery.of": "of",
  "gallery.photos": "Photos",
  "gallery.goto": "Go to photo",
  "pareto.title": "How NSGA-II moves a population toward the Pareto front",
  "pareto.x": "Selected features",
  "pareto.y": "Classification error",
  "pareto.min": "minimize",
  "pareto.front": "Pareto front",
  "pareto.label": "NSGA-II · Illustration",
  "pareto.replay": "Replay animation",
  "pareto.caption":
    "Illustration, not real results. Each point is a feature subset; both objectives are minimized.",
  "pareto.desc":
    "Illustrative scatter plot. The horizontal axis is the number of selected features and the vertical axis is the classification error, both to be minimized. A population of solutions starts scattered and, over the generations, moves down and to the left until it forms a curve: the Pareto front, where one objective cannot be reduced without worsening the other.",
  "contact.email": "Email",
  "contact.copied": "Copied",
  "404.title": "Page not found",
  "404.body": "This address does not exist or has changed.",
  "404.home": "Go to home",
  external: "(opens in a new tab)",
};

export const ui: Record<Lang, Record<UiKey, string>> = { es, en };

export function useTranslations(lang: Lang) {
  return (key: UiKey): string => ui[lang][key];
}

export function homePath(lang: Lang): string {
  return lang === "es" ? "/" : "/en/";
}

export function otherLang(lang: Lang): Lang {
  return lang === "es" ? "en" : "es";
}

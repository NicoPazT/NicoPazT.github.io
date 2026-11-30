import { defineCollection } from "astro:content";
import { glob, file } from "astro/loaders";
import { z } from "astro/zod";

/**
 * Every visible text is stored as { es, en }. Both keys are required and must be
 * non-empty, so the build fails if a translation is missing.
 */
const text = z.string().trim().min(1);
const loc = <T extends z.ZodType>(schema: T) => z.object({ es: schema, en: schema }).strict();
const locText = loc(text);
const locList = loc(z.array(text).min(1));
const url = z.url();

/** "YYYY-MM" month, used for dates shown as "abr. 2026". */
const month = z.string().regex(/^\d{4}-(0[1-9]|1[0-2])$/, "Use YYYY-MM");

/** A figure that is the same in both languages ("16x") or differs ("12.600" / "12,600"). */
const figure = z.union([text, locText]);

const link = z.object({ label: locText, href: url }).strict();

const experience = defineCollection({
  loader: glob({ pattern: "*.yaml", base: "./src/content/experience" }),
  schema: z
    .object({
      order: z.number().int(),
      company: text,
      companyNote: locText.optional(),
      role: locText,
      start: month,
      end: month.nullable(),
      location: locText,
      bullets: locList,
      /** Short figures shown as recorded results next to the entry. */
      results: z.array(z.object({ value: figure, label: locText }).strict()).default([]),
    })
    .strict(),
});

const projects = defineCollection({
  loader: glob({ pattern: "*.yaml", base: "./src/content/projects" }),
  schema: z
    .object({
      order: z.number().int(),
      title: locText,
      period: locText.optional(),
      summary: locText,
      role: locText,
      highlights: locList,
      stack: locList,
      links: z.array(link).default([]),
    })
    .strict(),
});

const publications = defineCollection({
  loader: glob({ pattern: "*.yaml", base: "./src/content/publications" }),
  schema: ({ image }) =>
    z
      .object({
        date: z.coerce.date(),
        eventShort: text,
        city: locText,
        dates: locText,
        post: locText,
        /** One line under the post, e.g. "Publicado en Springer (CCIS, vol. 2968)". */
        publishedIn: locText,
        /** Paper title, used as the post's accessible heading (not shown). */
        title: text,
        doi: text,
        bibtex: text,
        photos: z.array(z.object({ src: image(), alt: locText }).strict()).min(1),
      })
      .strict(),
});

const education = defineCollection({
  loader: glob({ pattern: "*.yaml", base: "./src/content/education" }),
  schema: z
    .object({
      order: z.number().int(),
      degree: locText,
      institution: text,
      start: month,
      end: month,
      /** English may be omitted when the line only makes sense in Spanish. */
      detail: z.object({ es: text, en: text.optional() }).strict(),
    })
    .strict(),
});

const skills = defineCollection({
  loader: file("./src/content/skills.yaml"),
  schema: z
    .object({
      id: text,
      order: z.number().int(),
      icon: z.enum(["code", "server", "database", "cloud", "spark", "tool"]),
      group: locText,
      items: z.array(locText).min(1),
    })
    .strict(),
});

const recommendations = defineCollection({
  loader: glob({ pattern: "*.yaml", base: "./src/content/recommendations" }),
  schema: z
    .object({
      author: text,
      authorRole: locText,
      /** Language the role is written in, when it is the same on both pages. */
      authorRoleLang: z.enum(["es", "en"]).optional(),
      authorUrl: url,
      originalLang: z.enum(["es", "en"]),
      quote: locText,
    })
    .strict(),
});

const profile = defineCollection({
  loader: file("./src/content/profile.yaml"),
  schema: z
    .object({
      id: text,
      name: text,
      headline: locList,
      /** Current role, shown under the headline. */
      current: locText,
      intro: locText,
      /** One line with the spoken languages, shown in the hero. */
      spokenLanguages: locText,
      about: locList,
      email: z.email(),
      linkedin: url,
      github: url,
      orcid: url,
      cv: loc(z.string().startsWith("/cv/")),
    })
    .strict(),
});

export const collections = {
  experience,
  projects,
  publications,
  education,
  skills,
  recommendations,
  profile,
};

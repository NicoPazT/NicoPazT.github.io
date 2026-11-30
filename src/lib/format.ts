import type { Lang } from "../i18n/ui";

const monthsEs = [
  "ene.",
  "feb.",
  "mar.",
  "abr.",
  "may.",
  "jun.",
  "jul.",
  "ago.",
  "sep.",
  "oct.",
  "nov.",
  "dic.",
];
const monthsEn = [
  "Jan.",
  "Feb.",
  "Mar.",
  "Apr.",
  "May",
  "Jun.",
  "Jul.",
  "Aug.",
  "Sep.",
  "Oct.",
  "Nov.",
  "Dec.",
];

/** "2026-04" -> "abr. 2026" / "Apr. 2026". */
export function formatMonth(value: string, lang: Lang): string {
  const [year, month] = value.split("-");
  const index = Number(month) - 1;
  const names = lang === "es" ? monthsEs : monthsEn;
  return `${names[index] ?? ""} ${year}`;
}

export function formatRange(
  start: string,
  end: string | null,
  lang: Lang,
  present: string,
): string {
  return `${formatMonth(start, lang)} - ${end ? formatMonth(end, lang) : present}`;
}

/** Machine-readable value for <time datetime>. */
export function isoMonth(value: string): string {
  return value;
}

/** Resolve a figure that may be shared or per language. */
export function figure(value: string | { es: string; en: string }, lang: Lang): string {
  return typeof value === "string" ? value : value[lang];
}

import { intlLocale } from "../i18n";

/* "2026-08" → "Aug 2026" / "août 2026" / "أغسطس 2026" … */
export function formatMonthYear(isoMonth, lng, month = "short") {
  const [y, m] = isoMonth.split("-").map(Number);
  return new Intl.DateTimeFormat(intlLocale(lng), { month, year: "numeric" }).format(new Date(y, (m || 1) - 1, 1));
}

export function formatRange(start, end, lng) {
  return `${formatMonthYear(start, lng)} – ${formatMonthYear(end, lng)}`;
}

export function formatDate(date, lng) {
  return new Intl.DateTimeFormat(intlLocale(lng), { day: "numeric", month: "short", year: "numeric" }).format(date);
}

/* Read a translated array safely. */
export function tList(t, key) {
  const value = t(key, { returnObjects: true });
  return Array.isArray(value) ? value : [];
}

/* Skill items: "@key" → translated term, anything else is a technology name. */
export function skillLabel(t, item) {
  return item.startsWith("@") ? t(`skills.terms.${item.slice(1)}`) : item;
}

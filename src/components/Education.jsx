import { useTranslation } from "react-i18next";
import { GraduationCap, Languages, MapPin } from "lucide-react";
import { EDUCATION, SPOKEN_LANGUAGES } from "../data";
import { useReveal } from "../hooks";
import { Reveal, Section, SectionHeader } from "./ui";

function LanguageBar({ lang, index }) {
  const { t } = useTranslation();
  const [ref, visible] = useReveal({ threshold: 0.4 });
  return (
    <li ref={ref}>
      <div className="mb-2 flex items-baseline justify-between gap-3 text-sm">
        <span className="font-semibold" style={{ color: "var(--text)" }}>{t(`languages.names.${lang.code}`)}</span>
        <span className="text-dim text-xs">{t(`languages.levels.${lang.level}`)}</span>
      </div>
      <div className="h-1.5 overflow-hidden rounded-full" style={{ background: "var(--surface)" }}>
        <div
          className="h-full rounded-full"
          style={{
            width: visible ? `${lang.value}%` : "0%",
            background: "linear-gradient(90deg, var(--accent), var(--accent-2))",
            transition: `width 1.2s cubic-bezier(0.16, 1, 0.3, 1) ${index * 120}ms`,
          }}
        />
      </div>
    </li>
  );
}

export default function Education() {
  const { t } = useTranslation();

  return (
    <Section id="education">
      <SectionHeader eyebrow={t("education.eyebrow")} title={t("education.title")} />
      <div className="grid gap-8 lg:grid-cols-[1.6fr_1fr]">
        <div>
          <h3 className="text-dim mb-5 text-xs font-semibold uppercase tracking-[0.18em]">{t("education.degrees")}</h3>
          <ol className="space-y-4">
            {EDUCATION.map((edu, i) => {
              const base = `education.items.${edu.id}`;
              return (
                <Reveal as="li" key={edu.id} delay={i * 90} className="card card-hover flex gap-4 p-5 sm:p-6">
                  <span
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl"
                    style={{ background: edu.current ? "var(--accent-soft)" : "var(--surface)", color: edu.current ? "var(--accent)" : "var(--muted)" }}
                  >
                    <GraduationCap size={20} aria-hidden="true" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-dim text-xs font-semibold tabular-nums">{edu.start} – {edu.end}</span>
                      {edu.current && <span className="chip chip-teal py-0.5">{t("education.current")}</span>}
                    </div>
                    <h4 className="mt-1.5 text-base font-bold leading-snug">{t(`${base}.degree`)}</h4>
                    <p className="text-muted mt-1 text-sm">{t(`${base}.school`)}</p>
                    <p className="text-dim mt-1 inline-flex items-center gap-1 text-xs">
                      <MapPin size={12} aria-hidden="true" /> {t(`${base}.location`)}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </ol>
        </div>

        <div>
          <h3 className="text-dim mb-5 text-xs font-semibold uppercase tracking-[0.18em]">{t("languages.title")}</h3>
          <Reveal delay={120} className="card card-hover p-6">
            <div className="mb-6 flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl" style={{ background: "var(--accent-2-soft)", color: "var(--accent-2)" }}>
                <Languages size={19} aria-hidden="true" />
              </span>
              <p className="font-display text-2xl font-extrabold">{SPOKEN_LANGUAGES.length}</p>
            </div>
            <ul className="space-y-5">
              {SPOKEN_LANGUAGES.map((lang, i) => (
                <LanguageBar key={lang.code} lang={lang} index={i} />
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}

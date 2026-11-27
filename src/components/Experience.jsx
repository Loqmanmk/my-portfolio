import { useTranslation } from "react-i18next";
import { Briefcase, CalendarDays, MapPin } from "lucide-react";
import { EXPERIENCES } from "../data";
import { formatRange, tList } from "../utils/format";
import { Reveal, Section, SectionHeader } from "./ui";

export default function Experience() {
  const { t, i18n } = useTranslation();
  const lng = i18n.resolvedLanguage;

  return (
    <Section id="experience">
      <SectionHeader eyebrow={t("experience.eyebrow")} title={t("experience.title")} subtitle={t("experience.subtitle")} />

      <ol className="relative space-y-8 ps-8 sm:ps-12">
        <span
          className="absolute bottom-2 start-[11px] top-2 w-px sm:start-[15px]"
          style={{ background: "linear-gradient(to bottom, var(--accent), var(--accent-2), transparent)" }}
          aria-hidden="true"
        />
        {EXPERIENCES.map((exp, i) => {
          const base = `experience.items.${exp.id}`;
          return (
            <Reveal as="li" key={exp.id} delay={i * 90} className="relative">
              <span
                className="absolute -start-8 top-7 flex h-6 w-6 items-center justify-center rounded-full sm:-start-12 sm:h-8 sm:w-8"
                style={{ background: "var(--bg)", border: "2px solid var(--accent)", color: "var(--accent)" }}
                aria-hidden="true"
              >
                <Briefcase size={13} />
              </span>

              <article className="card card-hover p-6 sm:p-7">
                <header className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <h3 className="text-lg font-bold sm:text-xl">{t(`${base}.role`)}</h3>
                    <p className="mt-1 text-sm font-semibold text-accent-2">{t(`${base}.company`)}</p>
                    <p className="text-dim mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs">
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin size={13} aria-hidden="true" />
                        {t(`${base}.location`)}
                      </span>
                      <span>{t(`${base}.team`)}</span>
                    </p>
                  </div>
                  <div className="flex shrink-0 flex-wrap gap-2 sm:flex-col sm:items-end">
                    <span className="chip gap-1.5">
                      <CalendarDays size={13} aria-hidden="true" />
                      {formatRange(exp.start, exp.end, lng)}
                    </span>
                    <span className="chip chip-teal">{t(`${base}.duration`)}</span>
                  </div>
                </header>

                <ul className="mt-5 space-y-2.5">
                  {tList(t, `${base}.points`).map((point) => (
                    <li key={point} className="text-muted flex gap-3 text-sm leading-relaxed">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: "var(--accent)" }} aria-hidden="true" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <ul className="mt-5 flex flex-wrap gap-2" aria-label={t("projects.stack")}>
                  {exp.stack.map((tech) => (
                    <li key={tech} className="chip">{tech}</li>
                  ))}
                </ul>
              </article>
            </Reveal>
          );
        })}
      </ol>
    </Section>
  );
}

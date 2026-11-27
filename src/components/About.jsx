import { useTranslation } from "react-i18next";
import { ArrowRight, BrainCircuit, CalendarDays, Clock, GraduationCap, ShieldCheck, Target, Users } from "lucide-react";
import { INFO } from "../data";
import { formatMonthYear, tList } from "../utils/format";
import { Reveal, Section, SectionHeader } from "./ui";

const TRAIT_ICONS = [Target, ShieldCheck, Users];

export default function About() {
  const { t, i18n } = useTranslation();
  const traits = tList(t, "about.traits");
  const start = formatMonthYear(INFO.availableFrom, i18n.resolvedLanguage, "long");

  const pfe = [
    { icon: Clock, label: t("about.pfe.duration"), value: t("about.pfe.durationValue") },
    { icon: CalendarDays, label: t("about.pfe.start"), value: start },
    { icon: BrainCircuit, label: t("about.pfe.field"), value: t("about.pfe.fieldValue") },
    { icon: GraduationCap, label: t("about.pfe.school"), value: t("about.pfe.schoolValue") },
  ];

  return (
    <Section id="about">
      <SectionHeader eyebrow={t("about.eyebrow")} title={t("about.title")} />
      <div className="grid gap-10 lg:grid-cols-[1.25fr_1fr] lg:gap-14">
        <Reveal className="space-y-5">
          <p className="text-muted text-base leading-relaxed sm:text-lg">{t("about.p1")}</p>
          <p className="text-muted text-base leading-relaxed sm:text-lg">{t("about.p2")}</p>
          <ul className="flex flex-wrap gap-3 pt-3">
            {traits.map((trait, i) => {
              const Icon = TRAIT_ICONS[i % TRAIT_ICONS.length];
              return (
                <li key={trait} className="chip chip-accent gap-2 px-3.5 py-2 text-sm">
                  <Icon size={15} aria-hidden="true" />
                  {trait}
                </li>
              );
            })}
          </ul>
        </Reveal>

        <Reveal delay={120} className="card card-hover p-6 sm:p-7">
          <div className="mb-6 flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl" style={{ background: "var(--accent-soft)", color: "var(--accent)" }}>
              <GraduationCap size={20} aria-hidden="true" />
            </span>
            <h3 className="text-lg font-bold">{t("about.pfe.title")}</h3>
          </div>
          <dl className="space-y-4">
            {pfe.map(({ icon: Icon, label, value }) => (
              <div key={label} className="flex items-start gap-3">
                <Icon size={17} className="text-dim mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <dt className="text-dim text-xs font-semibold uppercase tracking-wider">{label}</dt>
                  <dd className="mt-0.5 text-sm font-medium" style={{ color: "var(--text)" }}>{value}</dd>
                </div>
              </div>
            ))}
          </dl>
          <a href="#contact" className="btn btn-primary group mt-7 w-full">
            {t("about.pfe.cta")}
            <ArrowRight size={16} aria-hidden="true" className="transition-transform group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1" />
          </a>
        </Reveal>
      </div>
    </Section>
  );
}

import { useTranslation } from "react-i18next";
import { Award, CalendarDays, Eye, MapPin, Trophy } from "lucide-react";
import { CERTIFICATIONS, HACKATHON, INFO } from "../data";
import { formatMonthYear } from "../utils/format";
import { GithubIcon, Reveal, Section, SectionHeader } from "./ui";

export default function Achievements() {
  const { t, i18n } = useTranslation();

  return (
    <Section id="achievements">
      <SectionHeader eyebrow={t("achievements.eyebrow")} title={t("achievements.title")} />

      <div className="grid gap-5 md:grid-cols-2">
        {/* Hackathon */}
        <Reveal className="card card-hover relative overflow-hidden p-6 sm:p-7 md:row-span-2">
          <div
            className="glow"
            style={{ width: 260, height: 260, top: -120, insetInlineEnd: -100, background: "var(--accent-soft)" }}
            aria-hidden="true"
          />
          <p className="text-dim relative text-xs font-semibold uppercase tracking-[0.18em]">{t("achievements.hackathon")}</p>
          <span className="relative mt-5 flex h-14 w-14 items-center justify-center rounded-2xl" style={{ background: "var(--accent-soft)", color: "var(--accent)" }}>
            <Trophy size={26} aria-hidden="true" />
          </span>
          <h3 className="relative mt-5 text-xl font-bold sm:text-2xl">{t(`achievements.${HACKATHON.id}.title`)}</h3>
          <div className="text-dim relative mt-3 flex flex-wrap gap-x-5 gap-y-1.5 text-sm">
            <span className="inline-flex items-center gap-1.5">
              <MapPin size={14} aria-hidden="true" /> {t(`achievements.${HACKATHON.id}.org`)}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CalendarDays size={14} aria-hidden="true" /> {formatMonthYear(HACKATHON.date, i18n.resolvedLanguage, "long")}
            </span>
          </div>
          <p className="text-muted relative mt-4 leading-relaxed">{t(`achievements.${HACKATHON.id}.desc`)}</p>
        </Reveal>

        {/* Certifications */}
        <Reveal delay={100} className="card card-hover p-6 sm:p-7">
          <p className="text-dim text-xs font-semibold uppercase tracking-[0.18em]">{t("achievements.certifications")}</p>
          <ul className="mt-5 space-y-5">
            {CERTIFICATIONS.map((cert) => (
              <li key={cert.id} className="flex gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl" style={{ background: "var(--accent-2-soft)", color: "var(--accent-2)" }}>
                  <Award size={19} aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm font-semibold leading-snug" style={{ color: "var(--text)" }} lang="en">{cert.name}</p>
                  <p className="text-dim mt-1 text-xs">{cert.issuer}</p>
                  {cert.inProgress && <span className="chip chip-teal mt-2 py-0.5">{t("common.inProgress")}</span>}
                </div>
              </li>
            ))}
          </ul>
        </Reveal>

        {/* Interests */}
        <Reveal delay={180} className="card card-hover p-6 sm:p-7">
          <p className="text-dim text-xs font-semibold uppercase tracking-[0.18em]">{t("achievements.interests")}</p>
          <ul className="mt-5 space-y-5">
            <li className="flex gap-4">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl" style={{ background: "var(--surface)", color: "var(--accent)" }}>
                <Eye size={19} aria-hidden="true" />
              </span>
              <div>
                <p className="text-sm font-semibold" style={{ color: "var(--text)" }}>{t("achievements.watch.title")}</p>
                <p className="text-muted mt-1 text-sm">{t("achievements.watch.desc")}</p>
              </div>
            </li>
            <li className="flex gap-4">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl" style={{ background: "var(--surface)", color: "var(--accent)" }}>
                <GithubIcon size={18} />
              </span>
              <div>
                <p className="text-sm font-semibold" style={{ color: "var(--text)" }}>{t("achievements.oss.title")}</p>
                <p className="text-muted mt-1 text-sm">
                  {t("achievements.oss.desc")}{" "}
                  <a href={INFO.github} target="_blank" rel="noreferrer" className="font-medium text-accent hover:underline" dir="ltr">
                    @{INFO.githubHandle}
                  </a>
                </p>
              </div>
            </li>
          </ul>
        </Reveal>
      </div>
    </Section>
  );
}

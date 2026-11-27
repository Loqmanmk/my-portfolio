import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { ArrowRight, Languages, Mail, MapPin } from "lucide-react";
import { EXPERIENCES, INFO, SKILL_GROUPS, SPOKEN_LANGUAGES, TOTAL_PROJECTS } from "../data";
import { useCountUp, useReveal } from "../hooks";
import { formatMonthYear } from "../utils/format";
import { GithubIcon, LinkedinIcon } from "./ui";

const techCount = new Set(SKILL_GROUPS.flatMap((g) => g.items)).size;

const STATS = [
  { key: "internships", value: EXPERIENCES.length },
  { key: "projects", value: TOTAL_PROJECTS, suffix: "+" },
  { key: "technologies", value: Math.floor(techCount / 10) * 10, suffix: "+" },
  { key: "languages", value: SPOKEN_LANGUAGES.length },
];

function Stat({ value, suffix = "", label, active }) {
  const n = useCountUp(value, active);
  return (
    <div className="card card-hover px-5 py-4">
      <p className="font-display text-3xl font-extrabold tabular-nums" style={{ color: "var(--text)" }}>
        {n}
        <span className="text-accent">{suffix}</span>
      </p>
      <p className="text-dim mt-1 text-xs font-medium uppercase tracking-wider">{label}</p>
    </div>
  );
}

export default function Hero() {
  const { t, i18n } = useTranslation();
  const [mounted, setMounted] = useState(false);
  const [statsRef, statsVisible] = useReveal({ threshold: 0.3 });
  const date = formatMonthYear(INFO.availableFrom, i18n.resolvedLanguage, "long");

  useEffect(() => {
    const id = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(id);
  }, []);

  const enter = (delay) => ({
    className: `reveal ${mounted ? "is-visible" : ""}`,
    style: { "--delay": `${delay}ms` },
  });

  return (
    <section id="top" className="relative overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-24">
      <div className="bg-grid pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="glow" style={{ width: 520, height: 520, top: -180, insetInlineStart: -160, background: "var(--accent-soft)" }} aria-hidden="true" />
      <div className="glow" style={{ width: 420, height: 420, top: 120, insetInlineEnd: -140, background: "var(--accent-2-soft)" }} aria-hidden="true" />

      <div className="container-page relative">
        <div className="grid items-center gap-12 lg:grid-cols-[1.35fr_1fr] lg:gap-16">
          <div className="text-center lg:text-start">
            <div {...enter(0)}>
              <span
                className="inline-flex items-center gap-2.5 rounded-full px-3.5 py-1.5 text-xs font-semibold"
                style={{ background: "color-mix(in srgb, var(--success) 12%, transparent)", color: "var(--success)", border: "1px solid color-mix(in srgb, var(--success) 30%, transparent)" }}
              >
                <span className="animate-pulse-ring h-2 w-2 rounded-full" style={{ background: "var(--success)" }} />
                {t("hero.status", { date })}
              </span>
            </div>

            <div {...enter(80)}>
              <p className="text-muted mt-7 text-lg font-medium">{t("hero.greeting")}</p>
              <h1 className="mt-1 text-5xl font-extrabold leading-[1.05] sm:text-6xl lg:text-7xl">
                <span
                  style={{
                    background: "linear-gradient(120deg, var(--text) 35%, var(--accent) 75%, var(--accent-2))",
                    WebkitBackgroundClip: "text",
                    backgroundClip: "text",
                    color: "transparent",
                  }}
                >
                  {INFO.name}
                </span>
              </h1>
              <p className="font-display mt-4 text-xl font-semibold sm:text-2xl" style={{ color: "var(--accent-2)" }}>
                {t("hero.role")}
              </p>
            </div>

            <p {...enter(160)} className={`${enter(160).className} text-muted mx-auto mt-6 max-w-xl text-base leading-relaxed sm:text-lg lg:mx-0`}>
              {t("hero.headline", { date })}
            </p>

            <div {...enter(240)} className={`${enter(240).className} mt-9 flex flex-wrap items-center justify-center gap-3 lg:justify-start`}>
              <a href="#contact" className="btn btn-primary group">
                <Mail size={16} aria-hidden="true" />
                {t("hero.ctaContact")}
              </a>
              <a href="#projects" className="btn btn-secondary group">
                {t("hero.ctaProjects")}
                <ArrowRight size={16} aria-hidden="true" className="transition-transform group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1" />
              </a>
              <div className="flex items-center gap-2 sm:ms-2">
                <a href={INFO.github} target="_blank" rel="noreferrer" className="icon-btn hover:-translate-y-0.5" aria-label={t("common.github")} title={t("common.github")}>
                  <GithubIcon />
                </a>
                <a href={INFO.linkedin} target="_blank" rel="noreferrer" className="icon-btn hover:-translate-y-0.5" aria-label={t("common.linkedin")} title={t("common.linkedin")}>
                  <LinkedinIcon />
                </a>
              </div>
            </div>

            <div {...enter(320)} className={`${enter(320).className} text-dim mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm lg:justify-start`}>
              <span className="inline-flex items-center gap-1.5">
                <MapPin size={15} aria-hidden="true" /> {t("hero.location")}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Languages size={15} aria-hidden="true" />
                {SPOKEN_LANGUAGES.map((l) => t(`languages.names.${l.code}`)).join(" · ")}
              </span>
            </div>
          </div>

          <div {...enter(200)} className={`${enter(200).className} mx-auto w-full max-w-[340px]`}>
            <div className="animate-float relative">
              <div
                className="absolute -inset-3 rounded-[2rem] opacity-70 blur-2xl"
                style={{ background: "linear-gradient(135deg, var(--accent-soft), var(--accent-2-soft))" }}
                aria-hidden="true"
              />
              <div className="card relative overflow-hidden rounded-[1.75rem] p-2">
                <img
                  src={INFO.photo}
                  alt={t("hero.photoAlt")}
                  width="680"
                  height="800"
                  className="aspect-[4/5] w-full rounded-[1.35rem] object-cover"
                  style={{ objectPosition: "center 20%" }}
                  fetchPriority="high"
                />
                <div
                  className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-2 rounded-xl px-4 py-3 text-xs font-semibold"
                  style={{ background: "color-mix(in srgb, var(--bg-elevated) 85%, transparent)", backdropFilter: "blur(12px)", border: "1px solid var(--border)" }}
                >
                  <span style={{ color: "var(--text)" }}>{t("hero.badge")}</span>
                  <span className="h-2 w-2 rounded-full" style={{ background: "var(--success)" }} aria-hidden="true" />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div ref={statsRef} className="mt-16 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4">
          {STATS.map((s) => (
            <Stat key={s.key} value={s.value} suffix={s.suffix} label={t(`stats.${s.key}`)} active={statsVisible} />
          ))}
        </div>
      </div>
    </section>
  );
}

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useTranslation } from "react-i18next";
import { ArrowUpRight, Boxes, BrainCircuit, Building2, CalendarDays, CodeXml, GraduationCap, Smartphone, X } from "lucide-react";
import { EXPERIENCES, INFO, PROJECT_FILTERS, PROJECTS, TOTAL_PROJECTS } from "../data";
import { formatRange, tList } from "../utils/format";
import { GithubIcon, Reveal, Section, SectionHeader } from "./ui";

const MAX_TAGS = 4;

function projectIcon(project) {
  if (project.categories.includes("mobile")) return Smartphone;
  if (project.categories.includes("ai")) return BrainCircuit;
  return CodeXml;
}

function ProjectCard({ project, index, onOpen }) {
  const { t } = useTranslation();
  const base = `projects.items.${project.id}`;
  const Icon = projectIcon(project);
  const extra = project.stack.length - MAX_TAGS;

  return (
    <li className="animate-in" style={{ "--delay": `${index * 70}ms` }}>
      <button
        type="button"
        onClick={() => onOpen(project)}
        className="card card-hover group flex h-full w-full flex-col p-6 text-start"
        aria-haspopup="dialog"
      >
        <div className="flex items-center justify-between gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-110" style={{ background: "var(--accent-soft)", color: "var(--accent)" }}>
            <Icon size={20} aria-hidden="true" />
          </span>
          <span className={`chip ${project.type === "internship" ? "chip-teal" : "chip-accent"}`}>{t(`projects.types.${project.type}`)}</span>
        </div>

        <h3 className="mt-5 text-lg font-bold">{t(`${base}.name`)}</h3>
        <p className="text-muted mt-2 flex-1 text-sm leading-relaxed">{t(`${base}.tagline`)}</p>

        <ul className="mt-5 flex flex-wrap gap-1.5">
          {project.stack.slice(0, MAX_TAGS).map((tech) => (
            <li key={tech} className="chip">{tech}</li>
          ))}
          {extra > 0 && <li className="chip">+{extra}</li>}
        </ul>

        <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-accent">
          {t("projects.viewDetails")}
          <ArrowUpRight size={16} aria-hidden="true" className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 rtl:-scale-x-100 rtl:group-hover:-translate-x-0.5" />
        </span>
      </button>
    </li>
  );
}

function ProjectModal({ project, onClose }) {
  const { t, i18n } = useTranslation();
  const closeRef = useRef(null);
  const dialogRef = useRef(null);
  const base = `projects.items.${project.id}`;
  const exp = project.experience ? EXPERIENCES.find((e) => e.id === project.experience) : null;
  const Icon = projectIcon(project);

  useEffect(() => {
    const previous = document.activeElement;
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      /* Keep keyboard focus inside the dialog. */
      if (e.key === "Tab" && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll("a[href], button:not([disabled])");
        if (!focusable.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
      previous?.focus?.();
    };
  }, [onClose]);

  return createPortal(
    <div className="fixed inset-0 z-[60] flex items-end justify-center p-0 sm:items-center sm:p-6" role="presentation">
      <div className="animate-fade absolute inset-0" style={{ background: "rgba(5,7,12,0.65)", backdropFilter: "blur(6px)" }} onClick={onClose} aria-hidden="true" />
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        className="card animate-modal relative max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-b-none p-6 sm:rounded-2xl sm:p-8"
        style={{ background: "var(--bg-elevated)" }}
      >
        <button ref={closeRef} type="button" onClick={onClose} className="icon-btn absolute end-4 top-4" aria-label={t("common.close")}>
          <X size={18} aria-hidden="true" />
        </button>

        <div className="flex items-center gap-3 pe-12">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl" style={{ background: "var(--accent-soft)", color: "var(--accent)" }}>
            <Icon size={20} aria-hidden="true" />
          </span>
          <span className={`chip ${project.type === "internship" ? "chip-teal" : "chip-accent"}`}>{t(`projects.types.${project.type}`)}</span>
        </div>

        <h3 id="project-modal-title" className="mt-5 text-2xl font-extrabold sm:text-3xl">{t(`${base}.name`)}</h3>
        <p className="mt-2 text-base font-medium text-accent-2">{t(`${base}.tagline`)}</p>

        <div className="text-dim mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm">
          <span className="inline-flex items-center gap-1.5">
            {exp ? <Building2 size={15} aria-hidden="true" /> : <GraduationCap size={15} aria-hidden="true" />}
            {t(`${base}.context`)}
          </span>
          {exp && (
            <span className="inline-flex items-center gap-1.5">
              <CalendarDays size={15} aria-hidden="true" />
              {formatRange(exp.start, exp.end, i18n.resolvedLanguage)}
            </span>
          )}
        </div>

        <p className="text-muted mt-6 leading-relaxed">{t(`${base}.summary`)}</p>

        <h4 className="mt-7 text-sm font-bold uppercase tracking-wider">{t("projects.highlights")}</h4>
        <ul className="mt-3 space-y-2.5">
          {tList(t, `${base}.points`).map((point) => (
            <li key={point} className="text-muted flex gap-3 text-sm leading-relaxed">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: "var(--accent)" }} aria-hidden="true" />
              <span>{point}</span>
            </li>
          ))}
        </ul>

        <h4 className="mt-7 flex items-center gap-2 text-sm font-bold uppercase tracking-wider">
          <Boxes size={15} aria-hidden="true" /> {t("projects.stack")}
        </h4>
        <ul className="mt-3 flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <li key={tech} className="chip">{tech}</li>
          ))}
        </ul>

        <div className="mt-8 flex flex-wrap gap-3 border-t pt-6" style={{ borderColor: "var(--border)" }}>
          <a href={INFO.github} target="_blank" rel="noreferrer" className="btn btn-secondary">
            <GithubIcon size={16} />
            {t("projects.moreOnGithub")}
          </a>
          <button type="button" onClick={onClose} className="btn btn-primary">
            {t("common.close")}
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
}

export default function Projects() {
  const { t } = useTranslation();
  const [filter, setFilter] = useState("all");
  const [selected, setSelected] = useState(null);
  const close = useCallback(() => setSelected(null), []);

  const visible = filter === "all" ? PROJECTS : PROJECTS.filter((p) => p.categories.includes(filter));
  const count = (f) => (f === "all" ? PROJECTS.length : PROJECTS.filter((p) => p.categories.includes(f)).length);

  return (
    <Section id="projects">
      <SectionHeader eyebrow={t("projects.eyebrow")} title={t("projects.title")} subtitle={t("projects.subtitle")} />

      <div role="group" aria-label={t("projects.filterLabel")} className="-mx-1 mb-10 flex gap-2 overflow-x-auto px-1 pb-2 sm:flex-wrap sm:overflow-visible">
        {PROJECT_FILTERS.map((f) => {
          const active = filter === f;
          return (
            <button
              key={f}
              type="button"
              aria-pressed={active}
              onClick={() => setFilter(f)}
              className="inline-flex shrink-0 items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition-all duration-200"
              style={{
                background: active ? "var(--accent-strong)" : "var(--surface)",
                color: active ? "#fff" : "var(--muted)",
                border: `1px solid ${active ? "var(--accent-strong)" : "var(--border)"}`,
              }}
            >
              {t(`projects.filters.${f}`)}
              <span
                className="rounded-full px-1.5 text-[11px] tabular-nums"
                style={{ background: active ? "rgba(255,255,255,0.2)" : "var(--bg-elevated)" }}
              >
                {count(f)}
              </span>
            </button>
          );
        })}
      </div>

      {visible.length === 0 ? (
        <p className="text-muted">{t("projects.empty")}</p>
      ) : (
        <ul key={filter} className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((p, i) => (
            <ProjectCard key={p.id} project={p} index={i} onOpen={setSelected} />
          ))}
        </ul>
      )}

      {TOTAL_PROJECTS > PROJECTS.length && (
        <Reveal className="card mt-8 flex flex-col items-center gap-5 p-6 text-center sm:flex-row sm:justify-between sm:p-7 sm:text-start">
          <div className="flex flex-col items-center gap-4 sm:flex-row">
            <span
              className="font-display flex h-14 min-w-14 shrink-0 items-center justify-center rounded-2xl px-3 text-xl font-extrabold tabular-nums"
              style={{ background: "var(--accent-soft)", color: "var(--accent)" }}
            >
              +{TOTAL_PROJECTS - PROJECTS.length}
            </span>
            <div>
              <h3 className="text-lg font-bold">{t("projects.moreTitle", { number: TOTAL_PROJECTS - PROJECTS.length })}</h3>
              <p className="text-muted mt-1 text-sm">{t("projects.moreText")}</p>
            </div>
          </div>
          <a href="#contact" className="btn btn-secondary group shrink-0">
            {t("projects.moreCta")}
            <ArrowUpRight size={16} aria-hidden="true" className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 rtl:-scale-x-100" />
          </a>
        </Reveal>
      )}

      {selected && <ProjectModal project={selected} onClose={close} />}
    </Section>
  );
}

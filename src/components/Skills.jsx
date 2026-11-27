import { useTranslation } from "react-i18next";
import { BrainCircuit, Cloud, CodeXml, Cpu, Database, Layers, Server, ShieldCheck, Workflow, Wrench } from "lucide-react";
import { SKILL_GROUPS } from "../data";
import { skillLabel } from "../utils/format";
import { Reveal, Section, SectionHeader } from "./ui";

const ICONS = {
  ai: BrainCircuit,
  frontend: CodeXml,
  backend: Server,
  data: Database,
  devops: Cloud,
  automation: Workflow,
  security: ShieldCheck,
  systems: Cpu,
  tools: Wrench,
  architecture: Layers,
};

export default function Skills() {
  const { t } = useTranslation();

  return (
    <Section id="skills">
      <SectionHeader eyebrow={t("skills.eyebrow")} title={t("skills.title")} subtitle={t("skills.subtitle")} />
      <div className="gap-5 sm:columns-2 lg:columns-3">
        {SKILL_GROUPS.map((group, i) => {
          const Icon = ICONS[group.id] || CodeXml;
          const featured = group.id === "ai";
          return (
            <Reveal
              key={group.id}
              delay={(i % 3) * 80}
              className="card card-hover group mb-5 break-inside-avoid p-6"
              style={featured ? { borderColor: "color-mix(in srgb, var(--accent) 35%, transparent)" } : undefined}
            >
              <div className="mb-4 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span
                    className="flex h-10 w-10 items-center justify-center rounded-xl transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110"
                    style={{ background: featured ? "var(--accent-soft)" : "var(--surface)", color: featured ? "var(--accent)" : "var(--accent-2)" }}
                  >
                    <Icon size={19} aria-hidden="true" />
                  </span>
                  <h3 className="text-base font-bold">{t(`skills.groups.${group.id}`)}</h3>
                </div>
                <span className="text-dim text-xs font-semibold tabular-nums">{group.items.length}</span>
              </div>
              <ul className="flex flex-wrap gap-1.5">
                {group.items.map((item) => (
                  <li key={item} className={`chip ${featured ? "chip-accent" : ""}`}>{skillLabel(t, item)}</li>
                ))}
              </ul>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}

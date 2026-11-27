import { useTranslation } from "react-i18next";
import { ArrowUp, Mail } from "lucide-react";
import { INFO } from "../data";
import { useScroll } from "../hooks";
import { GithubIcon, LinkedinIcon } from "./ui";

export function BackToTop() {
  const { t } = useTranslation();
  const { y } = useScroll();
  const show = y > 700;
  return (
    <a
      href="#top"
      aria-label={t("common.backToTop")}
      title={t("common.backToTop")}
      tabIndex={show ? 0 : -1}
      aria-hidden={!show}
      className="icon-btn fixed bottom-6 end-6 z-30 h-11 w-11 shadow-lg transition-all duration-300 hover:-translate-y-1"
      style={{ opacity: show ? 1 : 0, pointerEvents: show ? "auto" : "none", transform: show ? undefined : "translateY(12px)", background: "var(--bg-elevated)" }}
    >
      <ArrowUp size={18} aria-hidden="true" />
    </a>
  );
}

export default function Footer() {
  const { t } = useTranslation();
  const year = new Date().getFullYear();

  return (
    <footer className="border-t" style={{ borderColor: "var(--border)" }}>
      <div className="container-page flex flex-col items-center justify-between gap-6 py-10 text-center md:flex-row md:text-start">
        <div>
          <p className="font-display text-base font-bold">{INFO.name}</p>
          <p className="text-dim mt-1 text-sm">{t("footer.tagline")}</p>
        </div>
        <div className="flex items-center gap-2">
          <a href={INFO.github} target="_blank" rel="noreferrer" className="icon-btn" aria-label={t("common.github")}><GithubIcon size={17} /></a>
          <a href={INFO.linkedin} target="_blank" rel="noreferrer" className="icon-btn" aria-label={t("common.linkedin")}><LinkedinIcon size={17} /></a>
          <a href={`mailto:${INFO.email}`} className="icon-btn" aria-label={t("common.email")}><Mail size={17} aria-hidden="true" /></a>
        </div>
        <div className="text-dim text-xs md:text-end">
          <p>© {year} {INFO.name}. {t("footer.rights")}</p>
          <p className="mt-1">{t("footer.built")}</p>
        </div>
      </div>
    </footer>
  );
}

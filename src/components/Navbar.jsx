import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { Check, ChevronDown, Globe, Menu, Moon, Sun, X } from "lucide-react";
import { INFO, SECTIONS, UI_LANGUAGES } from "../data";
import { useActiveSection, useScroll } from "../hooks";

function LanguageMenu() {
  const { t, i18n } = useTranslation();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const current = UI_LANGUAGES.find((l) => l.code === i18n.resolvedLanguage) || UI_LANGUAGES[0];

  useEffect(() => {
    if (!open) return;
    const onPointer = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const choose = (code) => {
    i18n.changeLanguage(code);
    setOpen(false);
  };

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        className="icon-btn w-auto gap-1.5 px-3"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={t("nav.language")}
        title={t("nav.language")}
        onClick={() => setOpen((v) => !v)}
      >
        <Globe size={16} aria-hidden="true" />
        <span className="text-xs font-semibold uppercase">{current.code}</span>
        <ChevronDown size={14} aria-hidden="true" className={`transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      {open && (
        <ul role="menu" className="menu absolute end-0 top-full z-50 mt-2 w-44">
          {UI_LANGUAGES.map((lang) => {
            const active = lang.code === current.code;
            return (
              <li key={lang.code} role="none">
                <button
                  type="button"
                  role="menuitemradio"
                  aria-checked={active}
                  lang={lang.code}
                  dir={lang.dir}
                  onClick={() => choose(lang.code)}
                  className="flex w-full items-center justify-between gap-3 rounded-lg px-3 py-2 text-sm transition-colors hover:bg-[var(--surface)]"
                  style={{ color: active ? "var(--text)" : "var(--muted)" }}
                >
                  <span>{lang.label}</span>
                  {active && <Check size={14} className="text-accent" aria-hidden="true" />}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

export default function Navbar({ theme, onToggleTheme }) {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  const { y, progress } = useScroll();
  const active = useActiveSection(SECTIONS);
  const scrolled = y > 12;

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className="fixed inset-x-0 top-0 z-40 transition-all duration-300"
      style={{
        background: scrolled || open ? "color-mix(in srgb, var(--bg) 82%, transparent)" : "transparent",
        backdropFilter: scrolled || open ? "saturate(160%) blur(16px)" : "none",
        WebkitBackdropFilter: scrolled || open ? "saturate(160%) blur(16px)" : "none",
        borderBottom: `1px solid ${scrolled ? "var(--border)" : "transparent"}`,
      }}
    >
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:start-4 focus:top-4 focus:z-50 btn btn-primary">
        {t("nav.skipToContent")}
      </a>

      <nav className="container-page flex h-16 items-center justify-between gap-4" aria-label={t("nav.primary")}>
        <a href="#top" className="flex items-center gap-2.5" aria-label={t("nav.home")}>
          <span
            className="font-display flex h-9 w-9 items-center justify-center rounded-xl text-sm font-extrabold text-white"
            style={{ background: "linear-gradient(135deg, var(--accent-strong), var(--accent-2))" }}
          >
            {INFO.initials}
          </span>
          <span className="font-display hidden text-sm font-bold sm:inline">{INFO.name}</span>
        </a>

        <ul className="hidden items-center xl:flex">
          {SECTIONS.map((id) => (
            <li key={id}>
              <a href={`#${id}`} className="nav-link" aria-current={active === id ? "true" : undefined}>
                {t(`nav.${id}`)}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <LanguageMenu />
          <button
            type="button"
            className="icon-btn"
            onClick={onToggleTheme}
            aria-label={t("nav.toggleTheme")}
            title={t("nav.toggleTheme")}
          >
            {theme === "dark" ? <Sun size={17} aria-hidden="true" /> : <Moon size={17} aria-hidden="true" />}
          </button>
          <button
            type="button"
            className="icon-btn xl:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? t("nav.closeMenu") : t("nav.openMenu")}
          >
            {open ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
          </button>
        </div>
      </nav>

      {open && (
        <div id="mobile-menu" className="animate-fade border-t xl:hidden" style={{ borderColor: "var(--border)" }}>
          <ul className="container-page grid gap-1 py-4 sm:grid-cols-2">
            {SECTIONS.map((id) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  onClick={() => setOpen(false)}
                  className="block rounded-lg px-3 py-2.5 text-sm font-medium transition-colors hover:bg-[var(--surface)]"
                  style={{ color: active === id ? "var(--text)" : "var(--muted)" }}
                >
                  {t(`nav.${id}`)}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="absolute inset-x-0 bottom-0 h-[2px]" aria-hidden="true">
        <div
          className="h-full origin-left rtl:origin-right"
          style={{
            transform: `scaleX(${progress})`,
            background: "linear-gradient(90deg, var(--accent), var(--accent-2))",
          }}
        />
      </div>
    </header>
  );
}

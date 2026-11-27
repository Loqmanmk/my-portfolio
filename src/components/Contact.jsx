import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import emailjs from "@emailjs/browser";
import { CircleCheck, Clock, LoaderCircle, Mail, MapPin, Phone, Send } from "lucide-react";
import { INFO } from "../data";
import { GithubIcon, LinkedinIcon, Reveal, Section, SectionHeader } from "./ui";

const COOLDOWN_S = 30;
const TOPICS = ["internship", "job", "collaboration", "freelance", "general"];
const EMPTY = { name: "", company: "", email: "", topic: "", message: "" };

function remainingCooldown() {
  try {
    const last = parseInt(localStorage.getItem("lastSubmitTime") || "0", 10);
    return Math.max(0, Math.ceil((COOLDOWN_S * 1000 - (Date.now() - last)) / 1000));
  } catch {
    return 0;
  }
}

export default function Contact() {
  const { t } = useTranslation();
  const [form, setForm] = useState(EMPTY);
  const [status, setStatus] = useState("idle"); // idle | loading | success | error
  const [reply, setReply] = useState("");
  const [cooldown, setCooldown] = useState(remainingCooldown);

  useEffect(() => {
    if (cooldown <= 0) return;
    const timer = setInterval(() => setCooldown((c) => Math.max(0, c - 1)), 1000);
    return () => clearInterval(timer);
  }, [cooldown > 0]); // eslint-disable-line react-hooks/exhaustive-deps

  const update = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message || cooldown > 0) return;
    try {
      localStorage.setItem("lastSubmitTime", String(Date.now()));
    } catch {
      /* storage unavailable */
    }
    setCooldown(COOLDOWN_S);
    setStatus("loading");

    const topicKey = form.topic || "general";
    try {
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        {
          name: form.name,
          email: form.email,
          company: form.company || "N/A",
          /* Subject arrives in English so the inbox stays consistent. */
          subject: t(`contact.topics.${topicKey}`, { lng: "en" }),
          message: form.message,
        },
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      );
      setReply(
        t("contact.autoReply", {
          name: form.name,
          company: form.company ? t("contact.fromCompany", { company: form.company }) : "",
          subject: t(`contact.topics.${topicKey}`),
          email: INFO.email,
        })
      );
      setStatus("success");
    } catch (err) {
      console.error("emailjs:", err);
      setStatus("error");
    }
  };

  const details = [
    { icon: Mail, label: t("common.email"), value: INFO.email, href: `mailto:${INFO.email}` },
    { icon: Phone, label: t("common.phone"), value: INFO.phone, href: `tel:${INFO.phone.replace(/\s/g, "")}` },
    { icon: MapPin, label: t("common.location"), value: t("hero.location") },
  ];

  const req = <span className="text-accent" aria-hidden="true"> *</span>;

  return (
    <Section id="contact">
      <SectionHeader eyebrow={t("contact.eyebrow")} title={t("contact.title")} subtitle={t("contact.subtitle")} />

      <div className="grid gap-8 lg:grid-cols-5">
        <div className="flex flex-col gap-4 lg:col-span-2">
          <h3 className="sr-only">{t("contact.info")}</h3>
          {details.map(({ icon: Icon, label, value, href }, i) => (
            <Reveal key={label} delay={i * 70} className="card card-hover flex items-center gap-4 p-5">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl" style={{ background: "var(--accent-soft)", color: "var(--accent)" }}>
                <Icon size={19} aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="text-dim text-xs font-semibold uppercase tracking-wider">{label}</p>
                {href ? (
                  <a href={href} className="block truncate text-sm font-medium text-accent hover:underline" dir="ltr">{value}</a>
                ) : (
                  <p className="text-sm font-medium" style={{ color: "var(--text)" }}>{value}</p>
                )}
              </div>
            </Reveal>
          ))}
          <Reveal delay={220} className="card p-5">
            <p className="text-dim mb-3 text-xs font-semibold uppercase tracking-wider">{t("contact.socials")}</p>
            <div className="flex flex-wrap gap-3">
              <a href={INFO.github} target="_blank" rel="noreferrer" className="btn btn-secondary px-4 py-2.5">
                <GithubIcon size={16} /> {t("common.github")}
              </a>
              <a href={INFO.linkedin} target="_blank" rel="noreferrer" className="btn btn-secondary px-4 py-2.5">
                <LinkedinIcon size={16} /> {t("common.linkedin")}
              </a>
            </div>
          </Reveal>
        </div>

        <Reveal delay={100} className="lg:col-span-3">
          <div className="card p-6 sm:p-8">
            {status === "success" ? (
              <div className="animate-in py-4 text-center" role="status">
                <CircleCheck size={48} className="mx-auto" style={{ color: "var(--success)" }} aria-hidden="true" />
                <h3 className="mt-4 text-xl font-bold">{t("contact.successTitle")}</h3>
                <p className="text-muted mt-2 text-sm">{t("contact.successText")}</p>
                <div className="text-muted mt-6 whitespace-pre-line rounded-xl p-5 text-start text-sm leading-relaxed" style={{ background: "var(--surface)", border: "1px solid var(--border)" }}>
                  {reply}
                </div>
                <button
                  type="button"
                  className="btn btn-primary mt-6"
                  onClick={() => {
                    setStatus("idle");
                    setForm(EMPTY);
                  }}
                >
                  {t("contact.sendAnother")}
                </button>
              </div>
            ) : (
              <form onSubmit={submit} className="flex flex-col gap-5" noValidate={false}>
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="c-name" className="label">{t("contact.fullName")}{req}</label>
                    <input id="c-name" className="field" autoComplete="name" placeholder={t("contact.fullNamePlaceholder")} value={form.name} onChange={update("name")} required maxLength={80} />
                  </div>
                  <div>
                    <label htmlFor="c-company" className="label">{t("contact.company")}</label>
                    <input id="c-company" className="field" autoComplete="organization" placeholder={t("contact.companyPlaceholder")} value={form.company} onChange={update("company")} maxLength={80} />
                  </div>
                </div>
                <div>
                  <label htmlFor="c-email" className="label">{t("contact.email")}{req}</label>
                  <input id="c-email" type="email" className="field" autoComplete="email" dir="ltr" placeholder={t("contact.emailPlaceholder")} value={form.email} onChange={update("email")} required maxLength={120} />
                </div>
                <div>
                  <label htmlFor="c-topic" className="label">{t("contact.subject")}</label>
                  <select id="c-topic" className="field" value={form.topic} onChange={update("topic")}>
                    <option value="">{t("contact.selectTopic")}</option>
                    {TOPICS.map((key) => (
                      <option key={key} value={key}>{t(`contact.topics.${key}`)}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="c-message" className="label">{t("contact.message")}{req}</label>
                  <textarea id="c-message" className="field resize-none" rows={5} placeholder={t("contact.messagePlaceholder")} value={form.message} onChange={update("message")} required maxLength={2000} />
                </div>

                {status === "error" && (
                  <p className="text-sm" style={{ color: "var(--danger)" }} role="alert">
                    {t("contact.error")}{" "}
                    <a href={`mailto:${INFO.email}`} className="font-semibold underline" dir="ltr">{INFO.email}</a>
                  </p>
                )}

                <button type="submit" className="btn btn-primary" disabled={status === "loading" || cooldown > 0}>
                  {status === "loading" ? (
                    <><LoaderCircle size={16} className="animate-spin" aria-hidden="true" /> {t("contact.sending")}</>
                  ) : cooldown > 0 ? (
                    <><Clock size={16} aria-hidden="true" /> {t("contact.cooldown", { seconds: cooldown })}</>
                  ) : (
                    <><Send size={16} className="rtl:-scale-x-100" aria-hidden="true" /> {t("contact.send")}</>
                  )}
                </button>

                {cooldown > 0 && status !== "loading" && (
                  <div className="rounded-xl p-4 text-sm" style={{ background: "var(--accent-soft)", border: "1px solid color-mix(in srgb, var(--accent) 25%, transparent)" }}>
                    {status !== "error" && <p className="text-xs font-semibold text-accent">{t("contact.sentTitle")}</p>}
                    <p className="text-muted mt-1 text-xs">{t("contact.sendAgainIn", { seconds: cooldown })}</p>
                    <div className="mt-3 h-1 overflow-hidden rounded-full" style={{ background: "var(--border)" }}>
                      <div className="h-full rounded-full transition-[width] duration-1000 ease-linear" style={{ width: `${(cooldown / COOLDOWN_S) * 100}%`, background: "linear-gradient(90deg, var(--accent), var(--accent-2))" }} />
                    </div>
                  </div>
                )}

                <p className="text-dim text-center text-xs">{t("contact.note")}</p>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </Section>
  );
}

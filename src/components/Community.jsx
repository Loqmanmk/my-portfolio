import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { addDoc, collection, doc, increment, onSnapshot, orderBy, query, updateDoc } from "firebase/firestore";
import { Check, Heart, LoaderCircle, MessageSquare, Send } from "lucide-react";
import { db } from "../firebase";
import { formatDate } from "../utils/format";
import { Reveal, Section, SectionHeader } from "./ui";

const EMOJIS = ["👋", "🔥", "💯", "🚀", "⭐", "🎯", "💡", "🤝", "😍", "🙌"];
const LIKED_KEY = "portfolio-liked";

function readLiked() {
  try {
    return localStorage.getItem(LIKED_KEY) === "1";
  } catch {
    return false;
  }
}

export default function Community() {
  const { t, i18n } = useTranslation();
  const [liked, setLiked] = useState(readLiked);
  const [likes, setLikes] = useState(0);
  const [comments, setComments] = useState([]);
  const [name, setName] = useState("");
  const [msg, setMsg] = useState("");
  const [emoji, setEmoji] = useState(EMOJIS[0]);
  const [status, setStatus] = useState("idle"); // idle | sending | done | error

  /* Live comments (Firestore: comments, newest first) */
  useEffect(() => {
    const q = query(collection(db, "comments"), orderBy("createdAt", "desc"));
    return onSnapshot(
      q,
      (snapshot) => setComments(snapshot.docs.map((d) => ({ id: d.id, ...d.data() }))),
      (err) => console.error("comments:", err)
    );
  }, []);

  /* Live like counter (Firestore: stats/likes.count) */
  useEffect(() => {
    return onSnapshot(
      doc(db, "stats", "likes"),
      (snap) => snap.exists() && setLikes(snap.data().count || 0),
      (err) => console.error("likes:", err)
    );
  }, []);

  const toggleLike = async () => {
    const next = !liked;
    setLiked(next);
    try {
      localStorage.setItem(LIKED_KEY, next ? "1" : "0");
    } catch {
      /* storage unavailable */
    }
    try {
      await updateDoc(doc(db, "stats", "likes"), { count: increment(next ? 1 : -1) });
    } catch (err) {
      console.error("like:", err);
      setLiked(!next);
    }
  };

  const submitComment = async (e) => {
    e.preventDefault();
    if (!name.trim() || !msg.trim() || status === "sending") return;
    setStatus("sending");
    try {
      await addDoc(collection(db, "comments"), {
        name: name.trim(),
        msg: msg.trim(),
        emoji,
        date: new Date().toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }),
        createdAt: new Date(),
      });
      setName("");
      setMsg("");
      setEmoji(EMOJIS[0]);
      setStatus("done");
      setTimeout(() => setStatus("idle"), 3000);
    } catch (err) {
      console.error("comment:", err);
      setStatus("error");
    }
  };

  const commentDate = (c) => {
    const d = c.createdAt?.toDate?.();
    return d ? formatDate(d, i18n.resolvedLanguage) : c.date;
  };

  return (
    <Section id="community">
      <SectionHeader eyebrow={t("community.eyebrow")} title={t("community.title")} subtitle={t("community.subtitle")} />

      <Reveal className="card mb-8 flex flex-col items-center justify-between gap-6 p-6 text-center sm:flex-row sm:p-8 sm:text-start">
        <div>
          <h3 className="text-xl font-bold">{t("community.likeTitle")}</h3>
          <p className="text-muted mt-1 text-sm">{t("community.likeSubtitle")}</p>
        </div>
        <div className="flex items-center gap-5">
          <div className="text-center">
            <p className="font-display text-4xl font-extrabold tabular-nums text-accent" aria-live="polite">{likes}</p>
            <p className="text-dim text-xs">{t("community.likes")}</p>
          </div>
          <button
            type="button"
            onClick={toggleLike}
            aria-pressed={liked}
            aria-label={liked ? t("community.unlike") : t("community.like")}
            title={liked ? t("community.unlike") : t("community.like")}
            className="flex h-16 w-16 items-center justify-center rounded-2xl transition-all duration-300 hover:scale-105 active:scale-90"
            style={{
              background: liked ? "linear-gradient(135deg, var(--accent-strong), #ec4899)" : "var(--surface)",
              border: `1px solid ${liked ? "transparent" : "var(--border)"}`,
              color: liked ? "#fff" : "var(--muted)",
              boxShadow: liked ? "0 12px 30px -10px rgba(236,72,153,0.6)" : "none",
            }}
          >
            <Heart size={26} fill={liked ? "currentColor" : "none"} aria-hidden="true" />
          </button>
        </div>
      </Reveal>

      <div className="grid gap-8 lg:grid-cols-2">
        <Reveal className="card p-6 sm:p-7">
          <h3 className="mb-5 text-lg font-bold">{t("community.leaveMessage")}</h3>
          <form onSubmit={submitComment} className="flex flex-col gap-4">
            <input
              className="field"
              placeholder={t("community.name")}
              aria-label={t("community.name")}
              value={name}
              onChange={(e) => setName(e.target.value)}
              maxLength={40}
              required
            />
            <textarea
              className="field resize-none"
              placeholder={t("community.message")}
              aria-label={t("community.message")}
              rows={4}
              value={msg}
              onChange={(e) => setMsg(e.target.value)}
              maxLength={300}
              required
            />
            <fieldset>
              <legend className="label">{t("community.pickEmoji")}</legend>
              <div className="flex flex-wrap gap-2">
                {EMOJIS.map((em) => (
                  <button
                    type="button"
                    key={em}
                    onClick={() => setEmoji(em)}
                    aria-pressed={emoji === em}
                    className="flex h-10 w-10 items-center justify-center rounded-xl text-lg transition-transform hover:scale-110"
                    style={{
                      background: emoji === em ? "var(--accent-soft)" : "var(--surface)",
                      border: `1px solid ${emoji === em ? "var(--accent)" : "var(--border)"}`,
                    }}
                  >
                    {em}
                  </button>
                ))}
              </div>
            </fieldset>
            {status === "error" && <p className="text-sm" style={{ color: "var(--danger)" }} role="alert">{t("community.error")}</p>}
            <button type="submit" className="btn btn-primary" disabled={status === "sending" || !name.trim() || !msg.trim()}>
              {status === "sending" ? (
                <><LoaderCircle size={16} className="animate-spin" aria-hidden="true" /> {t("community.posting")}</>
              ) : status === "done" ? (
                <><Check size={16} aria-hidden="true" /> {t("community.posted")}</>
              ) : (
                <><Send size={16} className="rtl:-scale-x-100" aria-hidden="true" /> {t("community.post")}</>
              )}
            </button>
          </form>
        </Reveal>

        <Reveal delay={100}>
          <h3 className="mb-5 flex items-center gap-2 text-lg font-bold">
            {t("community.messages")}
            <span className="chip py-0.5 tabular-nums">{comments.length}</span>
          </h3>
          {comments.length === 0 ? (
            <div className="card text-dim flex flex-col items-center gap-3 p-10 text-center">
              <MessageSquare size={28} aria-hidden="true" />
              <p className="text-sm">{t("community.empty")}</p>
            </div>
          ) : (
            <ul className="flex max-h-[420px] flex-col gap-3 overflow-y-auto pe-1">
              {comments.map((c) => (
                <li key={c.id} className="card p-4">
                  <div className="mb-2 flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full text-lg" style={{ background: "var(--surface)" }} aria-hidden="true">
                      {c.emoji}
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-bold" style={{ color: "var(--text)" }}>{c.name}</p>
                      <p className="text-dim text-xs">{commentDate(c)}</p>
                    </div>
                  </div>
                  <p className="text-muted whitespace-pre-line break-words text-sm" dir="auto">{c.msg}</p>
                </li>
              ))}
            </ul>
          )}
        </Reveal>
      </div>
    </Section>
  );
}

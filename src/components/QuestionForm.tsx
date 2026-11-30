import { FormEvent, useState } from "react";
import { Corners } from "./Hud";
import ui from "../locales/bg/ui.json";

const { form } = ui.about;

type Status = "idle" | "sending" | "sent" | "error" | "activate";

export default function QuestionForm() {
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;

    const formEl = event.currentTarget;
    const data = new FormData(formEl);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const question = String(data.get("question") ?? "").trim();
    const honeypot = String(data.get("_honey") ?? "").trim();

    if (honeypot) {
      formEl.reset();
      setStatus("sent");
      return;
    }

    const to = import.meta.env.VITE_CONTACT_EMAIL?.trim();
    if (!to) {
      setStatus("error");
      return;
    }

    setStatus("sending");

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(to)}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          question,
          _subject: `Въпрос от ${name}`,
          _replyto: email,
          _template: "table",
          _captcha: "false",
        }),
      });

      const payload = (await response.json().catch(() => ({}))) as {
        success?: string | boolean;
        message?: string;
      };
      const delivered = response.ok && (payload.success === true || payload.success === "true");

      if (!delivered) {
        setStatus(/activat/i.test(payload.message ?? "") ? "activate" : "error");
        return;
      }

      formEl.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  const feedback =
    status === "sent" ? form.sent : status === "activate" ? form.activate : status === "error" ? form.error : null;

  return (
    <form
      id="contact"
      className="relative mt-16 scroll-mt-28 border border-white/10 bg-white/[0.03] p-6 sm:p-8"
      onSubmit={onSubmit}
      onInput={() => {
        if (status === "sent" || status === "error" || status === "activate") setStatus("idle");
      }}
    >
      <Corners />
      <p className="hud-label flex items-center gap-3 text-accent">
        <span className="text-zinc-500">// 01</span>
        <span className="h-px w-10 bg-accent/60" />
        {form.kicker}
      </p>
      <h2 className="mt-5 font-display text-3xl font-black uppercase leading-none tracking-tight text-white sm:text-5xl">{form.title}</h2>
      <p className="mt-4 max-w-lg text-zinc-400">{form.text}</p>

      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        <label className="block">
          <span className="hud-label">{form.name}</span>
          <input
            type="text"
            name="name"
            required
            maxLength={120}
            autoComplete="name"
            placeholder={form.namePlaceholder}
            className="mt-2 w-full border border-white/15 bg-ink-950 px-4 py-3 text-white outline-none transition placeholder:text-zinc-600 focus:border-accent"
          />
        </label>
        <label className="block">
          <span className="hud-label">{form.email}</span>
          <input
            type="email"
            name="email"
            required
            maxLength={200}
            autoComplete="email"
            placeholder={form.emailPlaceholder}
            className="mt-2 w-full border border-white/15 bg-ink-950 px-4 py-3 text-white outline-none transition placeholder:text-zinc-600 focus:border-accent"
          />
        </label>
        <label className="block sm:col-span-2">
          <span className="hud-label">{form.question}</span>
          <textarea
            name="question"
            required
            maxLength={5000}
            rows={5}
            placeholder={form.questionPlaceholder}
            className="mt-2 w-full resize-y border border-white/15 bg-ink-950 px-4 py-3 text-white outline-none transition placeholder:text-zinc-600 focus:border-accent"
          />
        </label>
      </div>

      <input type="text" name="_honey" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 opacity-0" />

      <button type="submit" className="btn-primary mt-8 disabled:cursor-wait disabled:opacity-60" disabled={status === "sending"}>
        {status === "sending" ? form.sending : form.send}
      </button>

      {feedback && (
        <p role={status === "sent" ? "status" : "alert"} className={`mt-4 max-w-lg font-mono text-sm ${status === "sent" ? "text-accent" : "text-pulse"}`}>
          {feedback}
        </p>
      )}
    </form>
  );
}

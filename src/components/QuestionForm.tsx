import { Corners } from "./Hud";
import ui from "../locales/bg/ui.json";

const { form } = ui.about;

export default function QuestionForm() {
  return (
    <form
      id="contact"
      className="relative mt-16 scroll-mt-28 border border-white/10 bg-white/[0.03] p-6 sm:p-8"
      onSubmit={(event) => event.preventDefault()}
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
            autoComplete="email"
            placeholder={form.emailPlaceholder}
            className="mt-2 w-full border border-white/15 bg-ink-950 px-4 py-3 text-white outline-none transition placeholder:text-zinc-600 focus:border-accent"
          />
        </label>
        <label className="block sm:col-span-2">
          <span className="hud-label">{form.question}</span>
          <textarea
            name="question"
            rows={5}
            placeholder={form.questionPlaceholder}
            className="mt-2 w-full resize-y border border-white/15 bg-ink-950 px-4 py-3 text-white outline-none transition placeholder:text-zinc-600 focus:border-accent"
          />
        </label>
      </div>

      <button type="button" className="btn-primary mt-8">
        {form.send}
      </button>
    </form>
  );
}

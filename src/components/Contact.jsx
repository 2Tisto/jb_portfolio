import { useState } from 'react';
import { Mail, Send } from 'lucide-react';
import { site } from '../data/site';
import { Section } from './Section';

export default function Contact() {
  const [hint, setHint] = useState(false);

  function onSubmit(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get('name') || '').trim();
    const subject = String(data.get('subject') || '').trim();
    const message = String(data.get('message') || '').trim();
    const body = encodeURIComponent(`De : ${name}\n\n${message}`);
    const topic = encodeURIComponent(subject || `Contact portfolio — ${name}`);
    window.location.href = `mailto:${site.email}?subject=${topic}&body=${body}`;
    setHint(true);
  }

  return (
    <Section
      id="contact"
      kicker="Contact"
      title="Parlons d’un stage, d’un projet, d’une idée."
      intro="Une question ou une opportunité ? Le formulaire ouvre votre client mail — rien n’est stocké ici."
    >
      <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
        <div className="space-y-3">
          {!site.cv ? (
            <p className="rounded-2xl border border-dashed border-white/15 px-4 py-3 text-sm text-slate-300">
              TODO : ajouter le CV.
            </p>
          ) : null}
          <a
            href={`mailto:${site.email}`}
            className="glass lift flex items-center gap-3 rounded-3xl px-5 py-4"
          >
            <span className="grid h-10 w-10 place-items-center rounded-2xl bg-accent/15 text-accent">
              <Mail size={18} />
            </span>
            <span>
              <span className="block text-xs uppercase tracking-[0.2em] text-slate-400">Email</span>
              <span className="break-all text-sm text-white">{site.email}</span>
            </span>
          </a>
          {site.github ? (
            <a
              href={site.github}
              target="_blank"
              rel="noopener noreferrer"
              className="glass lift flex items-center gap-3 rounded-3xl px-5 py-4"
            >
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-accent/15 text-sm font-semibold text-accent">
                GH
              </span>
              <span>
                <span className="block text-sm text-white">
                  GitHub
                  <span className="sr-only"> (nouvel onglet)</span>
                </span>
                <span className="block text-xs text-slate-400">github.com/2Tisto</span>
              </span>
            </a>
          ) : null}
          {site.linkedin ? (
            <a
              href={site.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="glass lift flex items-center gap-3 rounded-3xl px-5 py-4"
            >
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-accent/15 text-sm font-semibold text-accent">
                in
              </span>
              <span>
                <span className="block text-sm text-white">
                  LinkedIn
                  <span className="sr-only"> (nouvel onglet)</span>
                </span>
                <span className="block break-all text-xs text-slate-400">jean-baptiste-vignonfodo</span>
              </span>
            </a>
          ) : null}
        </div>

        <form onSubmit={onSubmit} className="glass rounded-[1.75rem] p-6 md:p-8">
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block sm:col-span-1">
              <span className="mb-2 block text-xs uppercase tracking-[0.2em] text-slate-400">Nom</span>
              <input
                required
                name="name"
                autoComplete="name"
                className="w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-white transition focus:border-accent/60"
              />
            </label>
            <label className="block sm:col-span-1">
              <span className="mb-2 block text-xs uppercase tracking-[0.2em] text-slate-400">Sujet</span>
              <input
                required
                name="subject"
                autoComplete="off"
                defaultValue="Stage cybersécurité"
                className="w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-white transition focus:border-accent/60"
              />
            </label>
          </div>
          <label className="mt-4 block">
            <span className="mb-2 block text-xs uppercase tracking-[0.2em] text-slate-400">Message</span>
            <textarea
              required
              name="message"
              rows={5}
              autoComplete="off"
              className="w-full resize-y rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-white transition focus:border-accent/60"
            />
          </label>
          <button
            type="submit"
            className="mt-5 inline-flex items-center gap-2 rounded-full bg-accent px-5 py-3 text-sm font-semibold text-ink transition hover:brightness-110"
          >
            Envoyer le message
            <Send size={15} />
          </button>
          <p className={hint ? 'mt-3 text-sm text-slate-300' : 'sr-only'} role="status">
            {hint ? `Si rien ne s’ouvre, écrivez directement à ${site.email}.` : ''}
          </p>
        </form>
      </div>
    </Section>
  );
}

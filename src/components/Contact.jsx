import { useEffect, useRef, useState } from 'react';
import { Check, Copy, ExternalLink, Mail } from 'lucide-react';
import { site } from '../data/site';
import CvButton from './CvButton';
import { Section } from './Section';

async function copyText(text) {
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(text);
    return;
  }
  const area = document.createElement('textarea');
  area.value = text;
  area.setAttribute('readonly', '');
  area.className = 'fixed -left-[9999px] opacity-0';
  document.body.appendChild(area);
  area.select();
  const ok = document.execCommand('copy');
  document.body.removeChild(area);
  if (!ok) throw new Error('copy failed');
}

function ExternalCard({ href, badge, label, detail }) {
  if (!href) return null;
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="glass lift flex items-center gap-3 rounded-3xl px-5 py-4"
    >
      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-accent/15 text-sm font-semibold text-accent">
        {badge}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-[15px] font-medium text-white">{label}</span>
        {detail ? <span className="block truncate text-sm text-slate-400">{detail}</span> : null}
      </span>
      <ExternalLink size={16} className="shrink-0 text-slate-400" aria-hidden="true" />
      <span className="sr-only"> (nouvel onglet)</span>
    </a>
  );
}

export default function Contact() {
  const [status, setStatus] = useState('');
  const timer = useRef(0);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  async function onCopy() {
    try {
      await copyText(site.email);
      setStatus('Adresse copiée.');
    } catch {
      setStatus('Copie impossible : sélectionnez l’adresse manuellement.');
    }
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setStatus(''), 3000);
  }

  const copied = status === 'Adresse copiée.';

  return (
    <Section
      id="contact"
      kicker="Contact"
      title="Parlons d’un stage ou d’un projet."
      intro="Le plus simple est de m’écrire directement. Je réponds par email."
    >
      <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="glass rounded-[1.75rem] p-6 md:p-8">
          <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Email</p>
          <p className="mt-3 select-all font-mono text-base text-white sm:text-xl">
            {site.email.includes('@') ? (
              <>
                {site.email.slice(0, site.email.indexOf('@') + 1)}
                <wbr />
                {site.email.slice(site.email.indexOf('@') + 1)}
              </>
            ) : (
              site.email
            )}
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${site.email}`}
              className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-3 text-sm font-semibold text-ink transition hover:brightness-110"
            >
              <Mail size={16} aria-hidden="true" />
              Écrire un email
            </a>
            <button
              type="button"
              onClick={onCopy}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:border-white/30"
            >
              {copied ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
              {copied ? 'Copié' : 'Copier'}
              <span className="sr-only"> l’adresse email</span>
            </button>
          </div>
          <p className="mt-3 min-h-6 text-[15px] text-slate-300" role="status" aria-live="polite">
            {status}
          </p>
        </div>

        <div className="space-y-3">
          <ExternalCard href={site.github} badge="GH" label="GitHub" detail={site.github.replace(/^https?:\/\//, '')} />
          <ExternalCard href={site.linkedin} badge="in" label="LinkedIn" />
          <CvButton className="glass lift flex items-center gap-3 rounded-3xl px-5 py-4 text-[15px] font-medium text-white" />
        </div>
      </div>
    </Section>
  );
}

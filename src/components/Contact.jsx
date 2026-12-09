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

function ExternalCard({ href, label, detail }) {
  if (!href) return null;
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="glass lift flex items-center gap-3 rounded-card px-5 py-4"
    >
      <span className="min-w-0 flex-1">
        <span className="block text-[15px] font-medium text-text">{label}</span>
        {detail ? <span className="block truncate font-mono text-sm text-muted">{detail}</span> : null}
      </span>
      <ExternalLink size={18} strokeWidth={1.5} className="shrink-0 text-muted" aria-hidden="true" />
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
  const at = site.email.indexOf('@');

  return (
    <Section id="contact" kicker="Contact" title="Un stage, un échange, une question ?">
      <div className="glass rounded-card p-6 md:p-10">
        <p className="font-mono text-label font-medium uppercase text-muted">Email</p>
        <p className="mt-3 select-all font-mono text-[clamp(1.125rem,4.4vw,2.25rem)] leading-tight text-text">
          {at > -1 ? (
            <>
              {site.email.slice(0, at + 1)}
              <wbr />
              {site.email.slice(at + 1)}
            </>
          ) : (
            site.email
          )}
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <a
            href={`mailto:${site.email}`}
            className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-btn bg-signal px-5 text-sm font-semibold text-ink transition hover:brightness-110 sm:w-auto"
          >
            <Mail size={18} strokeWidth={1.5} aria-hidden="true" />
            Écrire un email
          </a>
          <button
            type="button"
            onClick={onCopy}
            className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-btn border border-line px-5 text-sm font-semibold text-text transition hover:border-signal/40 sm:w-auto"
          >
            {copied ? (
              <Check size={18} strokeWidth={1.5} aria-hidden="true" />
            ) : (
              <Copy size={18} strokeWidth={1.5} aria-hidden="true" />
            )}
            {copied ? 'Adresse copiée' : 'Copier l’adresse'}
          </button>
        </div>
        <p className="mt-3 min-h-6 text-[15px] text-muted" role="status" aria-live="polite">
          {status}
        </p>
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <ExternalCard href={site.github} label="GitHub" detail={site.github.replace(/^https?:\/\//, '')} />
        <ExternalCard href={site.linkedin} label="LinkedIn" detail={site.linkedin.replace(/^https?:\/\//, '')} />
        <CvButton className="glass lift flex items-center gap-3 rounded-card px-5 py-4 text-[15px] font-medium text-text" />
      </div>
    </Section>
  );
}

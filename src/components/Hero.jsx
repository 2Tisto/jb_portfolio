import { ArrowUpRight, Mail } from 'lucide-react';
import { profile, site } from '../data/site';
import CvButton from './CvButton';

const step = (n) => ({ '--delay': `${n * 80}ms` });

export default function Hero() {
  return (
    <section id="accueil" className="relative overflow-hidden pb-16 pt-28 md:pb-24 md:pt-32 lg:pt-36">
      <div className="halo pointer-events-none absolute inset-0" aria-hidden="true" />

      <div className="relative mx-auto grid max-w-page gap-12 px-5 md:px-8 lg:grid-cols-12 lg:items-center lg:gap-8">
        <div className="min-w-0 lg:col-span-7">
          {site.availability ? (
            <p
              className="rise inline-flex items-center gap-2 rounded-badge border border-line bg-surface px-2.5 py-1 font-mono text-xs text-text"
              style={step(0)}
            >
              <span className="h-1.5 w-1.5 rounded-full bg-phosphor" aria-hidden="true" />
              {site.availability}
            </p>
          ) : null}

          <h1 className="rise text-h1 text-text" style={step(1)}>
            <span className="block whitespace-nowrap">{site.firstName}</span>
            <span className="block whitespace-nowrap">{site.lastName}</span>
          </h1>

          <p className="rise mt-6 max-w-xl font-mono text-sm leading-relaxed text-signal sm:text-[15px]" style={step(2)}>
            {site.role}
          </p>

          <p className="rise mt-4 max-w-xl text-[17px] leading-relaxed text-text" style={step(3)}>
            {site.summary}
          </p>

          <div className="rise mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center" style={step(4)}>
            <a
              href="#projets"
              className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-btn bg-signal px-5 text-sm font-semibold text-ink transition hover:brightness-110 sm:w-auto"
            >
              Voir mes projets
              <ArrowUpRight size={18} strokeWidth={1.5} aria-hidden="true" />
            </a>
            <a
              href="#contact"
              className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-btn border border-line px-5 text-sm font-semibold text-text transition hover:border-signal/40 sm:w-auto"
            >
              <Mail size={18} strokeWidth={1.5} aria-hidden="true" />
              Me contacter
            </a>
            <CvButton className="inline-flex h-11 items-center gap-2 px-2 text-sm text-muted hover:text-text" />
          </div>
        </div>

        <aside aria-label="Profil" className="rise min-w-0 lg:col-span-5" style={step(3)}>
          <div className="overflow-hidden rounded-card border border-line bg-surface">
            <div className="flex h-11 items-center gap-2 border-b border-line px-4">
              <span className="h-2.5 w-2.5 rounded-full bg-line" aria-hidden="true" />
              <span className="h-2.5 w-2.5 rounded-full bg-line" aria-hidden="true" />
              <span className="h-2.5 w-2.5 rounded-full bg-line" aria-hidden="true" />
              <span className="ml-2 font-mono text-xs text-muted">profil.txt</span>
            </div>
            <div className="terminal-scan px-5 py-6 sm:px-7 sm:py-8">
              {site.portrait ? (
                <img
                  src={site.portrait}
                  alt={`Portrait de ${site.name}`}
                  className="mb-6 aspect-[4/3] w-full rounded-card object-cover"
                />
              ) : null}
              <dl className="font-mono text-[15px] leading-relaxed sm:text-base">
                {profile.map((row) => (
                  <div
                    key={row.key}
                    className="grid grid-cols-[6.75rem_1fr] gap-x-3 border-b border-line/70 py-3 first:pt-0 sm:grid-cols-[8rem_1fr]"
                  >
                    <dt className="text-muted">{row.key}&nbsp;:</dt>
                    <dd className={row.accent ? 'font-medium text-signal' : 'text-text'}>{row.value}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-5 font-mono text-[15px] text-text sm:text-base" aria-hidden="true">
                <span className="text-phosphor">$</span> <span className="caret" />
              </p>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}

import { ArrowUpRight, Download, Mail } from 'lucide-react';
import { highlights, site } from '../data/site';
import Typewriter from './Typewriter';

export default function Hero() {
  return (
    <section id="accueil" className="relative overflow-hidden pt-28 md:min-h-screen">
      <div className="pointer-events-none absolute inset-0 mesh" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-0 dots opacity-40" aria-hidden="true" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-5 pb-16 md:min-h-[calc(100vh-7rem)] md:grid-cols-[1.15fr_0.85fr] md:gap-12 md:px-8 md:pb-24 lg:gap-16">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <p className="inline-flex items-center gap-2 rounded-full border border-accent/25 bg-accent/10 px-3 py-1 text-xs font-medium text-accent">
              <span className="h-1.5 w-1.5 rounded-full bg-accent motion-safe:animate-pulse" aria-hidden="true" />
              {site.availability}
            </p>
            <p className="rounded-full border border-white/10 px-3 py-1 text-xs text-slate-300">{site.location}</p>
          </div>

          <h1
            aria-label={`${site.firstName} ${site.lastName}`}
            className="font-display mt-6 text-4xl font-extrabold leading-[0.95] tracking-tight text-white sm:text-6xl lg:text-7xl"
          >
            <span className="block">{site.firstName}</span>
            <span className="block">{site.lastName}</span>
          </h1>

          <p className="mt-5 max-w-xl text-xl font-medium text-white sm:text-2xl">{site.role}</p>

          <p className="mt-3 text-lg text-slate-300 sm:text-xl">
            Je me spécialise en <Typewriter words={site.roles} className="font-semibold text-accent" />
          </p>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">{site.summary}</p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#projets"
              className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-3 text-sm font-semibold text-ink transition hover:brightness-110"
            >
              Voir mes projets
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:border-white/30"
            >
              <Mail size={16} aria-hidden="true" />
              Me contacter
            </a>
            {site.github ? (
              <a
                href={site.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-2 text-sm text-slate-300 hover:text-white"
              >
                GitHub
                <span className="sr-only"> (nouvel onglet)</span>
              </a>
            ) : null}
            {site.linkedin ? (
              <a
                href={site.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-2 text-sm text-slate-300 hover:text-white"
              >
                LinkedIn
                <span className="sr-only"> (nouvel onglet)</span>
              </a>
            ) : null}
            {site.cv ? (
              <a
                href={site.cv}
                className="inline-flex items-center gap-2 px-2 text-sm text-slate-300 hover:text-white"
              >
                <Download size={16} aria-hidden="true" />
                Télécharger mon CV
              </a>
            ) : null}
          </div>
        </div>

        <aside aria-label="En bref" className="relative">
          <div
            className="absolute -inset-px rounded-[2rem] bg-gradient-to-br from-accent/45 via-white/10 to-accent-2/35"
            aria-hidden="true"
          />
          <div className="relative rounded-[2rem] bg-[#070a12]/90 p-6 sm:p-8">
            {site.portrait ? (
              <img
                src={site.portrait}
                alt={`Portrait de ${site.name}`}
                className="mb-6 aspect-[4/3] w-full rounded-2xl object-cover"
              />
            ) : null}
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-accent">En bref</p>
            <dl className="mt-2">
              {highlights.map((item) => (
                <div
                  key={item.label}
                  className="flex items-baseline justify-between gap-4 border-b border-white/10 py-3.5 last:border-b-0"
                >
                  <dt className="text-xs uppercase tracking-[0.16em] text-slate-400">{item.label}</dt>
                  <dd className="text-right text-sm font-medium text-white">{item.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </aside>
      </div>
    </section>
  );
}

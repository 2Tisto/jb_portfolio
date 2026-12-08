import { ArrowUpRight, Mail } from 'lucide-react';
import { highlights, site } from '../data/site';
import CvButton from './CvButton';

export default function Hero() {
  return (
    <section id="accueil" className="relative overflow-hidden pt-28 xl:min-h-screen">
      <div className="pointer-events-none absolute inset-0 mesh" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-0 dots opacity-40" aria-hidden="true" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-5 pb-16 md:px-8 xl:min-h-[calc(100vh-7rem)] xl:grid-cols-[1.15fr_0.85fr] xl:gap-16 xl:pb-24">
        <div className="rise min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            {site.availability ? (
              <p className="inline-flex items-center gap-2 rounded-full border border-accent/25 bg-accent/10 px-3 py-1 text-xs font-medium text-accent">
                <span className="h-1.5 w-1.5 rounded-full bg-accent motion-safe:animate-pulse" aria-hidden="true" />
                {site.availability}
              </p>
            ) : null}
            <p className="rounded-full border border-white/10 px-3 py-1 text-xs text-slate-300">{site.location}</p>
          </div>

          <h1 className="font-display mt-6 text-[min(4.5rem,calc((100vw-2.75rem)/11.3))] xl:text-[3.25rem] font-extrabold leading-[0.95] tracking-tight text-white">
            <span className="block whitespace-nowrap">{site.firstName}</span>
            <span className="block whitespace-nowrap">{site.lastName}</span>
          </h1>

          <p className="mt-5 max-w-xl text-lg font-medium leading-snug text-white sm:text-xl">{site.role}</p>

          <p className="mt-3 text-lg text-slate-300 sm:text-xl">
            Je me forme à l’<span className="font-semibold text-accent">OSINT</span> et à la{' '}
            <span className="font-semibold text-accent">cryptographie</span>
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
            <CvButton className="inline-flex items-center gap-2 px-2 text-sm text-slate-300 hover:text-white" />
          </div>
        </div>

        <aside aria-label="En bref" className="rise relative w-full max-w-md xl:max-w-none">
          <div
            className="absolute -inset-px rounded-[1.4rem] bg-gradient-to-br from-accent/40 via-white/10 to-accent-2/30"
            aria-hidden="true"
          />
          <div className="relative overflow-hidden rounded-[1.35rem] bg-[#05070d]/95">
            <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
              <span className="h-2.5 w-2.5 rounded-full bg-white/15" aria-hidden="true" />
              <span className="h-2.5 w-2.5 rounded-full bg-white/15" aria-hidden="true" />
              <span className="h-2.5 w-2.5 rounded-full bg-accent/70" aria-hidden="true" />
              <span className="ml-2 font-mono text-xs text-slate-400">profil.txt</span>
            </div>
            <div className="terminal-scan px-5 py-6 sm:px-7 sm:py-7">
              {site.portrait ? (
                <img
                  src={site.portrait}
                  alt={`Portrait de ${site.name}`}
                  className="mb-5 aspect-[4/3] w-full rounded-xl object-cover"
                />
              ) : null}
              <dl className="space-y-3">
                {highlights.map((item) => (
                  <div key={item.label} className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 font-mono text-[15px]">
                    <dt className="text-slate-400">{item.label}</dt>
                    <dd className="text-white">{item.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}

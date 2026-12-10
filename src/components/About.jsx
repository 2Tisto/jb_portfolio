import { about, facts } from '../data/site';
import { Section } from './Section';

export default function About() {
  return (
    <Section id="apropos" kicker="À propos" title="La sécurité d’abord, le code pour la pratiquer.">
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
        <div className="min-w-0 space-y-5 text-[17px] leading-relaxed text-text lg:col-span-7">
          {about.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>

        <div className="min-w-0 space-y-4 lg:col-span-5">
          <div className="glass rounded-card p-6">
            <p className="font-mono text-label font-medium uppercase text-muted">Fiche</p>
            <dl className="mt-4 font-mono text-[15px] leading-relaxed">
              {facts.filter((fact) => fact.value).map((fact) => (
                <div
                  key={fact.label}
                  className="grid grid-cols-1 gap-x-3 min-[480px]:grid-cols-[7.5rem_minmax(0,1fr)] border-b border-line/70 py-2.5 last:border-b-0 last:pb-0 first:pt-0"
                >
                  <dt className="text-muted">{fact.label.toLowerCase()}&nbsp;:</dt>
                  <dd className="text-text">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <aside
            aria-label="Éthique"
            className="rounded-r-card border-l-2 border-signal bg-surface px-5 py-4 text-[15px] leading-relaxed text-text"
          >
            <p className="font-mono text-label font-medium uppercase text-signal">Éthique</p>
            <p className="mt-2">{about.ethics}</p>
          </aside>
        </div>
      </div>
    </Section>
  );
}

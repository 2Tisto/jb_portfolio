import { ShieldCheck } from 'lucide-react';
import { about, facts } from '../data/site';
import { Section } from './Section';

export default function About() {
  return (
    <Section
      id="apropos"
      kicker="À propos"
      title="La sécurité d’abord, le code pour la pratiquer."
      intro={about.lead}
    >
      <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="space-y-4 text-base leading-relaxed text-slate-300 md:text-lg">
          {about.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        <div>
          <div className="grid grid-cols-2 gap-3">
            {facts.map((fact) => (
              <div key={fact.label} className="glass rounded-card p-5">
                <p className="text-xs uppercase tracking-[0.2em] text-slate-400">{fact.label}</p>
                <p className="mt-2 font-display text-base font-semibold leading-snug text-white">{fact.value}</p>
              </div>
            ))}
          </div>
          <p className="mt-3 flex gap-3 rounded-card border border-accent/25 bg-accent/[0.06] px-5 py-4 text-[15px] leading-relaxed text-slate-200">
            <ShieldCheck size={18} className="mt-0.5 shrink-0 text-accent" aria-hidden="true" />
            <span>
              <span className="font-semibold text-white">Éthique : </span>
              {about.ethics}
            </span>
          </p>
        </div>
      </div>
    </Section>
  );
}

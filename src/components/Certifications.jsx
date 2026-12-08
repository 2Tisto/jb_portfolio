import { ExternalLink } from 'lucide-react';
import { certificationGroups } from '../data/site';
import { Section } from './Section';

export default function Certifications() {
  return (
    <Section
      id="certificats"
      kicker="Certificats & CTF"
      title="Ce que je peux faire vérifier."
      intro="D’abord la cybersécurité et les CTF, puis Linux et les réseaux, puis la data et l’IA."
    >
      <div className="space-y-12">
        {certificationGroups.map((group) => (
          <div key={group.id}>
            <h3 className="font-display text-lg font-bold text-white">{group.label}</h3>
            <ul className="mt-4 grid gap-3 md:grid-cols-2">
              {group.items.map((item) => (
                <li key={item.title} className="glass flex flex-col rounded-[1.75rem] p-5 md:p-6">
                  {item.kind ? (
                    <p className="text-xs uppercase tracking-[0.16em] text-accent">{item.kind}</p>
                  ) : null}
                  <h4 className={`font-display text-lg font-bold leading-snug text-white ${item.kind ? 'mt-2' : ''}`}>
                    {item.title}
                  </h4>
                  <p className="mt-2 text-sm text-slate-300">
                    {item.org}
                    <span className="text-slate-400"> · </span>
                    {item.date}
                  </p>
                  {item.href ? (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:underline"
                    >
                      Vérifier
                      <ExternalLink size={14} aria-hidden="true" />
                      <span className="sr-only"> (nouvel onglet)</span>
                    </a>
                  ) : (
                    <p className="mt-4 rounded-2xl border border-dashed border-white/15 px-4 py-3 text-sm text-slate-300">
                      TODO : lien de vérification.
                    </p>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}

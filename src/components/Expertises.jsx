import { Code2, Network, Server, Shield } from 'lucide-react';
import { skills } from '../data/site';
import { Pill, Section } from './Section';

const icons = {
  Cybersécurité: Shield,
  'Java / Spring': Server,
  'PHP / Laravel': Code2,
  'C++ & réseau': Network,
};

// Une seule légende pour toute la section, affichée tant qu’au moins une étiquette n’a pas de preuve.
const hasUnproven = skills.some((skill) =>
  skill.items.some((item) => !(typeof item === 'string' ? '' : item.proof)),
);

export default function Expertises() {
  return (
    <Section
      id="competences"
      kicker="Compétences"
      title="Ce que je pratique."
      intro="La cybersécurité est au centre. Le développement web et le C++ réseau me servent à la pratiquer et à construire mes outils."
      note={
        hasUnproven
          ? 'En cours de consolidation : chaque compétence deviendra un lien vers sa preuve dès qu’elle sera publique.'
          : undefined
      }
    >
      <div className="grid gap-4 md:grid-cols-2">
        {skills.map((skill) => {
          const Icon = icons[skill.name] ?? Shield;
          return (
            <article key={skill.name} className="glass min-w-0 rounded-card p-6">
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-btn border border-line bg-surface-2 text-signal">
                  <Icon size={18} strokeWidth={1.5} aria-hidden="true" />
                </span>
                <h3 className="text-h3 text-text">{skill.name}</h3>
              </div>
              <p className="mt-4 text-[15px] leading-relaxed text-muted">{skill.hint}</p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {skill.items.map((item) => {
                  const tool = typeof item === 'string' ? { label: item } : item;
                  return (
                    <li key={tool.label}>
                      <Pill href={tool.proof}>
                        {tool.label}
                      </Pill>
                    </li>
                  );
                })}
              </ul>
            </article>
          );
        })}
      </div>
    </Section>
  );
}

import { Code2, Network, Server, Shield } from 'lucide-react';
import { skills } from '../data/site';
import { Pill, Section } from './Section';

const icons = {
  Cybersécurité: Shield,
  'Java / Spring': Server,
  'PHP / Laravel': Code2,
  'C++ & réseau': Network,
};

export default function Expertises() {
  return (
    <Section
      id="competences"
      kicker="Compétences"
      title="Ce que je pratique."
      intro="La cybersécurité est au centre. Le développement web et le C++ réseau me servent à la pratiquer et à construire mes outils."
    >
      <div className="grid gap-4 sm:grid-cols-2">
        {skills.map((skill) => {
          const Icon = icons[skill.name] ?? Shield;
          return (
            <article key={skill.name} className="glass rounded-[1.75rem] p-6 md:p-7">
              <div className="mb-5 grid h-11 w-11 place-items-center rounded-2xl bg-accent/15 text-accent">
                <Icon size={20} />
              </div>
              <h3 className="font-display text-xl font-bold text-white">{skill.name}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-slate-400">{skill.hint}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {skill.items.map((item) => (
                  <Pill key={item}>{item}</Pill>
                ))}
              </div>
            </article>
          );
        })}
      </div>
    </Section>
  );
}

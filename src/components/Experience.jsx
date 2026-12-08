import { experience } from '../data/site';
import { Section } from './Section';

export default function Experience() {
  return (
    <Section
      id="parcours"
      kicker="Parcours"
      title="Où je mets la sécurité en pratique."
      intro="Les postes en cours, puis le stage déjà effectué."
    >
      <ol className="grid gap-4">
        {experience.map((item) => (
          <li key={`${item.org}-${item.dates}`} className="glass rounded-[1.75rem] p-6 md:p-7">
            <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
              <div>
                <h3 className="font-display text-xl font-bold text-white">{item.role}</h3>
                <p className="mt-1 text-sm text-slate-300">{item.org}</p>
                {item.meta ? <p className="mt-2 text-sm text-slate-400">{item.meta}</p> : null}
              </div>
              <p className="text-sm font-medium text-accent md:text-right">{item.dates}</p>
            </div>
            {item.yearTodo ? (
              <p className="mt-4 rounded-2xl border border-dashed border-white/15 px-4 py-3 text-sm text-slate-300">
                TODO : préciser l’année de ce stage.
              </p>
            ) : null}
          </li>
        ))}
      </ol>
    </Section>
  );
}

import { ExternalLink } from 'lucide-react';
import { nextSteps, projects } from '../data/site';
import { Pill, Section } from './Section';

const links = [
  { key: 'repo', label: 'Dépôt' },
  { key: 'demo', label: 'Démo' },
  { key: 'writeup', label: 'Write-up' },
];

function ProjectLink({ href, label }) {
  if (!href) return null;
  const external = /^https?:\/\//i.test(href);
  return (
    <a
      href={href}
      className="inline-flex items-center gap-1 text-[15px] font-medium text-accent hover:underline"
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      {label}
      {external ? (
        <>
          <ExternalLink size={14} aria-hidden="true" />
          <span className="sr-only"> (nouvel onglet)</span>
        </>
      ) : null}
    </a>
  );
}

function Field({ label, children }) {
  return (
    <div>
      <dt className="font-mono text-xs uppercase tracking-[0.16em] text-accent">{label}</dt>
      <dd className="mt-1 text-[15px] leading-relaxed text-slate-300">{children}</dd>
    </div>
  );
}

export default function Projects() {
  const hasLinks = projects.some((project) => links.some((link) => project[link.key]));

  return (
    <Section
      id="projets"
      kicker="Projets"
      title={hasLinks ? 'Projets et dépôts.' : 'Projets de formation.'}
      intro={
        hasLinks
          ? 'Chaque fiche résume le problème, ce qui a été fait et la stack utilisée, avec un lien quand il existe.'
          : 'Chaque fiche résume le problème, ce qui a été fait et la stack utilisée. Les dépôts seront ajoutés au fil de leur publication.'
      }
    >
      <div className="grid gap-4 md:grid-cols-3">
        {projects.map((project) => {
          const projectLinks = links.filter((link) => project[link.key]);
          return (
            <article key={project.id} className="glass flex flex-col rounded-[1.75rem] p-6 md:p-7">
              <span className="font-mono text-xs tracking-[0.2em] text-slate-400">[{project.id}]</span>
              <h3 className="font-display mt-3 text-2xl font-bold text-white">{project.title}</h3>
              <dl className="mt-4 flex-1 space-y-4">
                {project.problem ? <Field label="Problème">{project.problem}</Field> : null}
                {project.work ? <Field label="Réalisation">{project.work}</Field> : null}
                {project.stack?.length ? (
                  <div>
                    <dt className="font-mono text-xs uppercase tracking-[0.16em] text-accent">Stack</dt>
                    <dd className="mt-2 flex flex-wrap gap-2">
                      {project.stack.map((tag) => (
                        <Pill key={tag}>{tag}</Pill>
                      ))}
                    </dd>
                  </div>
                ) : null}
                {project.result ? <Field label="Résultat">{project.result}</Field> : null}
              </dl>
              {projectLinks.length ? (
                <div className="mt-5 flex flex-wrap gap-x-4 gap-y-2 border-t border-white/10 pt-4">
                  {projectLinks.map((link) => (
                    <ProjectLink key={link.key} href={project[link.key]} label={link.label} />
                  ))}
                </div>
              ) : null}
            </article>
          );
        })}
      </div>

      <div className="glass mt-10 rounded-[1.75rem] p-6 md:p-8">
        <h3 className="font-display text-xl font-bold text-white">Ce que je construis ensuite</h3>
        <ul className="mt-5 grid gap-3 md:grid-cols-3">
          {nextSteps.map((item) => (
            <li key={item} className="rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-4 text-[15px] leading-relaxed text-slate-300">
              {item}
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}

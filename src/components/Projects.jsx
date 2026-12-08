import { ExternalLink } from 'lucide-react';
import { nextSteps, projects } from '../data/site';
import { Pill, Section } from './Section';

const links = [
  { key: 'repo', label: 'Dépôt' },
  { key: 'demo', label: 'Démo' },
  { key: 'writeup', label: 'Write-up' },
];

function ProjectLink({ href, label }) {
  const external = /^https?:\/\//i.test(href);
  return (
    <a
      href={href}
      className="inline-flex items-center gap-1.5 text-[15px] font-medium text-signal hover:underline"
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      {label}
      {external ? (
        <>
          <ExternalLink size={14} strokeWidth={1.5} aria-hidden="true" />
          <span className="sr-only"> (nouvel onglet)</span>
        </>
      ) : null}
    </a>
  );
}

function Field({ label, children }) {
  return (
    <div>
      <dt className="font-mono text-label font-medium uppercase text-signal">{label}</dt>
      <dd className="mt-1 text-[15px] leading-relaxed text-text">{children}</dd>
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
          : 'Chaque fiche résume le problème, ce qui a été fait et la stack utilisée.'
      }
    >
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => {
          const projectLinks = links.filter((link) => project[link.key]);
          return (
            <article key={project.id} className="glass flex flex-col overflow-hidden rounded-card">
              {project.image ? (
                <img src={project.image} alt="" className="aspect-video w-full border-b border-line object-cover" />
              ) : null}
              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-label font-medium text-signal">{project.id}</span>
                  {project.status ? (
                    <span className="rounded-badge border border-line bg-surface-2 px-2 py-0.5 font-mono text-label uppercase text-muted">
                      {project.status}
                    </span>
                  ) : null}
                </div>
                <h3 className="mt-3 text-h3 text-text">{project.title}</h3>
                <dl className="mt-4 flex-1 space-y-4">
                  {project.problem ? <Field label="Problème">{project.problem}</Field> : null}
                  {project.work ? <Field label="Réalisation">{project.work}</Field> : null}
                  {project.stack?.length ? (
                    <div>
                      <dt className="font-mono text-label font-medium uppercase text-signal">Stack</dt>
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
                  <div className="mt-5 flex flex-wrap gap-x-4 gap-y-2 border-t border-line pt-4">
                    {projectLinks.map((link) => (
                      <ProjectLink key={link.key} href={project[link.key]} label={link.label} />
                    ))}
                  </div>
                ) : null}
              </div>
            </article>
          );
        })}
      </div>

      <div className="glass mt-10 rounded-card p-6 md:p-8">
        <h3 className="text-h3 text-text">Ce que je construis ensuite</h3>
        <ul className="mt-5 grid gap-3 md:grid-cols-3">
          {nextSteps.map((item) => (
            <li key={item} className="rounded-btn border border-line bg-surface-2 px-4 py-4 text-[15px] leading-relaxed text-text">
              {item}
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}

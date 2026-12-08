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
      className="inline-flex items-center gap-1 text-sm font-medium text-accent hover:underline"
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

export default function Projects() {
  const missingLinks = projects.every((project) => !project.repo && !project.demo && !project.writeup);

  return (
    <Section
      id="projets"
      kicker="Projets"
      title="Des réalisations concrètes."
      intro="Trois projets pour comprendre le trafic, protéger l’accès, et chercher les failles en premier."
    >
      <div className="grid gap-4 md:grid-cols-3">
        {projects.map((project) => (
          <article key={project.id} className="glass lift flex flex-col rounded-[1.75rem] p-6 md:p-7">
            <span className="font-mono text-xs tracking-[0.2em] text-accent">[{project.id}]</span>
            <h3 className="font-display mt-3 text-2xl font-bold text-white">{project.title}</h3>
            <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-300">{project.desc}</p>
            {project.learned ? (
              <p className="mt-4 border-t border-white/10 pt-4 text-sm leading-relaxed text-slate-300">
                <span className="font-mono text-xs uppercase tracking-[0.16em] text-accent">Retenu</span>
                <span className="mt-1 block">{project.learned}</span>
              </p>
            ) : null}
            <div className="mt-5 flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <Pill key={tag}>{tag}</Pill>
              ))}
            </div>
            <div className="mt-5 flex flex-wrap gap-x-4 gap-y-2">
              {links.map((link) => (
                <ProjectLink key={link.key} href={project[link.key]} label={link.label} />
              ))}
            </div>
          </article>
        ))}
      </div>

      <div className="glass mt-10 rounded-[1.75rem] p-6 md:p-8">
        <h3 className="font-display text-xl font-bold text-white">Ce que je construis ensuite</h3>
        <ul className="mt-5 grid gap-3 md:grid-cols-3">
          {nextSteps.map((item) => (
            <li key={item} className="rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-4 text-sm leading-relaxed text-slate-300">
              {item}
            </li>
          ))}
        </ul>
      </div>

      {missingLinks ? (
        <p className="mt-6 rounded-2xl border border-dashed border-white/15 px-4 py-3 text-sm text-slate-300">
          TODO : dépôts, démos et write-ups de ces projets.
        </p>
      ) : null}
    </Section>
  );
}

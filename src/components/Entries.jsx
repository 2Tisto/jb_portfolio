import { ExternalLink } from 'lucide-react';
import { Pill, Section } from './Section';

function VerifyLink({ href }) {
  if (!href) return null;
  const external = /^https?:\/\//i.test(href);
  return (
    <a
      href={href}
      className="inline-flex items-center gap-1.5 text-[15px] font-medium text-signal hover:underline"
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      Vérifier
      {external ? (
        <>
          <ExternalLink size={14} strokeWidth={1.5} aria-hidden="true" />
          <span className="sr-only"> (nouvel onglet)</span>
        </>
      ) : null}
    </a>
  );
}

// Lignes façon palmarès : statut, nom et plateforme, date, lien « Vérifier ».
// Section masquée tant que la liste est vide.
export default function Entries({ id, kicker, title, intro, items }) {
  if (!items?.length) return null;

  return (
    <Section id={id} kicker={kicker} title={title} intro={intro}>
      <ul className="glass divide-y divide-line overflow-hidden rounded-card">
        {items.map((item) => (
          <li
            key={`${item.title}-${item.date || ''}`}
            className="grid items-center gap-x-6 gap-y-2 px-5 py-4 md:grid-cols-[8rem_1fr_7rem_6.5rem]"
          >
            <span className="font-mono text-label font-medium uppercase text-signal">{item.status || item.category}</span>
            <div className="min-w-0">
              <h3 className="text-base font-semibold text-text">{item.title}</h3>
              {item.status && item.category ? <p className="text-[15px] text-muted">{item.category}</p> : null}
              {item.tags?.length ? (
                <div className="mt-2 flex flex-wrap gap-2">
                  {item.tags.map((tag) => (
                    <Pill key={tag}>{tag}</Pill>
                  ))}
                </div>
              ) : null}
            </div>
            <span className="font-mono text-[15px] text-muted">{item.date}</span>
            <span className="md:text-right">
              <VerifyLink href={item.href} />
            </span>
          </li>
        ))}
      </ul>
    </Section>
  );
}

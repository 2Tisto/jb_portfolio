import { ExternalLink } from 'lucide-react';
import { Pill, Section } from './Section';

function EntryLink({ href, label }) {
  if (!href) return null;
  const external = /^https?:\/\//i.test(href);
  return (
    <a
      href={href}
      className="mt-4 inline-flex items-center gap-1.5 text-[15px] font-medium text-accent hover:underline"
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

// Section masquée tant que la liste est vide.
export default function Entries({ id, kicker, title, intro, items }) {
  if (!items?.length) return null;

  return (
    <Section id={id} kicker={kicker} title={title} intro={intro}>
      <ul className="grid gap-4 md:grid-cols-2">
          {items.map((item) => (
            <li key={`${item.title}-${item.date || ''}`} className="glass flex flex-col rounded-[1.75rem] p-6">
              {item.category ? (
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-accent">{item.category}</p>
              ) : null}
              <h3 className="font-display mt-2 text-xl font-bold text-white">{item.title}</h3>
              {item.date ? <p className="mt-2 text-[15px] text-slate-400">{item.date}</p> : null}
              {item.tags?.length ? (
                <div className="mt-4 flex flex-wrap gap-2">
                  {item.tags.map((tag) => (
                    <Pill key={tag}>{tag}</Pill>
                  ))}
                </div>
              ) : null}
              <EntryLink href={item.href} label="Ouvrir" />
            </li>
          ))}
      </ul>
    </Section>
  );
}

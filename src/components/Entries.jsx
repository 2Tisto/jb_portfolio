import { ExternalLink } from 'lucide-react';
import { Pill, Section } from './Section';

function EntryLink({ href, label }) {
  if (!href) return null;
  const external = /^https?:\/\//i.test(href);
  return (
    <a
      href={href}
      className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:underline"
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

export default function Entries({ id, kicker, title, intro, items, empty }) {
  return (
    <Section id={id} kicker={kicker} title={title} intro={intro}>
      {items.length === 0 ? (
        <p className="max-w-2xl rounded-[1.75rem] border border-white/10 bg-white/[0.03] px-6 py-8 text-sm leading-relaxed text-slate-300">
          {empty}
        </p>
      ) : (
        <ul className="grid gap-4 md:grid-cols-2">
          {items.map((item) => (
            <li key={`${item.title}-${item.date || ''}`} className="glass lift flex flex-col rounded-[1.75rem] p-6">
              {item.category ? (
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-accent">{item.category}</p>
              ) : null}
              <h3 className="font-display mt-2 text-xl font-bold text-white">{item.title}</h3>
              {item.date ? <p className="mt-2 text-sm text-slate-400">{item.date}</p> : null}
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
      )}
    </Section>
  );
}

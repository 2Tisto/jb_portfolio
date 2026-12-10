import { ArrowUpRight } from 'lucide-react';
import { Pill, Section } from './Section';

// Étiquette discrète : « Réussite » en accent, « Participation » en neutre. Le texte porte la distinction, pas seulement la couleur.
function Distinction({ value }) {
  if (!value) return null;
  const tone = value === 'Réussite' ? 'border-signal/40 text-signal' : 'border-line text-muted';
  return (
    <span className={`inline-flex items-center rounded-badge border px-2 py-0.5 font-mono text-[11px] uppercase tracking-wider ${tone}`}>
      {value}
    </span>
  );
}

function Row({ item }) {
  const external = /^https?:\/\//i.test(item.url || '');
  const body = (
    <>
      <div className="flex items-start justify-between gap-4 md:contents">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
            <h4 className="text-base font-semibold text-text">{item.title}</h4>
            <Distinction value={item.distinction} />
          </div>
          {item.issuer || item.category ? <p className="mt-1 text-[15px] text-muted">{item.issuer || item.category}</p> : null}
          {item.tags?.length ? (
            <div className="mt-2 flex flex-wrap gap-2">
              {item.tags.map((tag) => (
                <Pill key={tag}>{tag}</Pill>
              ))}
            </div>
          ) : null}
          {item.id ? (
            <p className="mt-1.5 break-all font-mono text-xs text-muted">
              <span className="uppercase">ID</span> {item.id}
            </p>
          ) : null}
        </div>
        <div className="flex shrink-0 items-center gap-3 pt-0.5 md:justify-end md:pt-0">
          {item.date ? <span className="whitespace-nowrap font-mono text-[15px] text-muted">{item.date}</span> : null}
          {item.url ? <ArrowUpRight size={16} strokeWidth={1.5} aria-hidden="true" className="text-signal" /> : null}
        </div>
      </div>
    </>
  );
  const layout = 'block px-5 py-4 md:grid md:grid-cols-[1fr_9rem] md:items-center md:gap-x-6';

  return (
    <li>
      {item.url ? (
        <a
          href={item.url}
          className={`${layout} transition hover:bg-surface-2`}
          {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        >
          {body}
          {external ? <span className="sr-only"> (nouvel onglet)</span> : null}
        </a>
      ) : (
        <div className={layout}>{body}</div>
      )}
    </li>
  );
}

// Preuves regroupées par catégorie (CTF, Certifications), lignes façon palmarès.
// Section masquée tant qu’aucun groupe n’a d’entrée.
export default function Entries({ id, kicker, title, intro, groups = [], items }) {
  // Compatibilité avec les listes simples (write-ups) : un seul groupe sans titre.
  const list = groups.length ? groups : items?.length ? [{ label: '', items }] : [];
  if (!list.length) return null;

  return (
    <Section id={id} kicker={kicker} title={title} intro={intro}>
      <div className="space-y-8">
        {list.map((group, index) => (
          <div key={group.label || index}>
            {group.label ? (
              <h3 className="mb-3 font-mono text-label font-medium uppercase text-muted">{group.label}</h3>
            ) : null}
            <ul className="glass divide-y divide-line overflow-hidden rounded-card">
              {group.items.map((item) => (
                <Row key={`${item.title}-${item.date || ''}`} item={{ url: item.url ?? item.href ?? '', ...item }} />
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}

import useReveal from '../hooks/useReveal';
import { sectionNumber } from '../data/site';

export function Section({ id, kicker, title, intro, note, children }) {
  const ref = useReveal();
  const number = sectionNumber(id);

  return (
    <section id={id} className="relative scroll-mt-20 py-20">
      <div ref={ref} data-reveal="shown" className="mx-auto max-w-page pl-5 pr-20 md:pl-8 xl:pr-8">
        {kicker ? (
          <p className="flex items-baseline gap-3 font-mono text-label font-medium uppercase text-muted">
            {number ? <span className="text-signal">{number}</span> : null}
            <span>{kicker}</span>
          </p>
        ) : null}
        {title ? <h2 className="mt-3 max-w-2xl text-h2 text-text">{title}</h2> : null}
        {intro ? <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted md:text-lg">{intro}</p> : null}
        {note ? <p className="mt-3 max-w-2xl font-mono text-xs leading-relaxed text-amber">{note}</p> : null}
        <div className={title || intro || note ? 'mt-8 md:mt-10' : ''}>{children}</div>
      </div>
    </section>
  );
}

// Étiquette d’outil. `href` la relie à sa preuve ; `status` (ex. « en cours ») affiche un marqueur texte ambre.
export function Pill({ children, href, status, className = '' }) {
  const base = `inline-flex items-center gap-1.5 rounded-badge border border-line bg-surface-2 px-2.5 py-1 font-mono text-xs text-muted ${className}`;
  const content = (
    <>
      {children}
      {status ? (
        <span className="inline-flex items-center gap-1 text-[11px] text-amber">
          <span aria-hidden="true">·</span>
          {status}
        </span>
      ) : null}
    </>
  );
  if (href) {
    const external = /^https?:\/\//i.test(href);
    return (
      <a
        href={href}
        className={`${base} transition hover:border-signal/40 hover:text-text`}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      >
        {content}
      </a>
    );
  }
  return <span className={base}>{content}</span>;
}

export function Section({ id, kicker, title, intro, children }) {
  return (
    <section id={id} className="relative scroll-mt-20 py-20 md:py-28">
      <div className="mx-auto max-w-page px-5 md:px-8">
        {kicker ? (
          <p className="font-mono text-label font-medium uppercase text-signal">{kicker}</p>
        ) : null}
        {title ? (
          <h2 className="mt-3 max-w-2xl text-h2 text-text">
            {title}
          </h2>
        ) : null}
        {intro ? <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted md:text-lg">{intro}</p> : null}
        <div className={title || intro ? 'mt-10 md:mt-14' : ''}>{children}</div>
      </div>
    </section>
  );
}

export function Pill({ children, className = '' }) {
  return (
    <span className={`rounded-badge border border-line bg-surface-2 px-2.5 py-1 font-mono text-xs text-muted ${className}`}>
      {children}
    </span>
  );
}

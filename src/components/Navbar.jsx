import { useEffect, useId, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { nav, sectionNumber, site } from '../data/site';

export default function Navbar({ activeId }) {
  const [open, setOpen] = useState(false);
  const menuId = useId();
  const toggleRef = useRef(null);
  const brandRef = useRef(null);
  const menuRef = useRef(null);

  const closeMenu = (restoreFocus = true) => {
    setOpen(false);
    if (restoreFocus) toggleRef.current?.focus();
  };

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    // Rend le reste de la page inerte tant que le menu mobile est ouvert.
    const background = [brandRef.current, document.getElementById('contenu'), document.querySelector('footer')].filter(
      Boolean,
    );
    background.forEach((el) => {
      el.inert = open;
    });
    return () => {
      document.body.style.overflow = '';
      background.forEach((el) => {
        el.inert = false;
      });
    };
  }, [open]);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeMenu();
        return;
      }
      if (event.key !== 'Tab') return;
      // Piège le focus entre le bouton et les liens du menu.
      const links = Array.from(menuRef.current?.querySelectorAll('a[href]') ?? []);
      const focusables = [toggleRef.current, ...links].filter(Boolean);
      if (focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      const active = document.activeElement;
      if (!focusables.includes(active)) {
        event.preventDefault();
        (event.shiftKey ? last : first).focus();
      } else if (event.shiftKey && active === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  useEffect(() => {
    const onResize = () => {
      if (window.matchMedia('(min-width: 1024px)').matches) setOpen(false);
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  return (
    <>
      {open ? (
        <div className="fixed inset-0 z-40 bg-ink/80 backdrop-blur-sm lg:hidden" aria-hidden="true" onClick={() => closeMenu()} />
      ) : null}

      <header className="fixed inset-x-0 top-0 z-50 h-14 border-b border-line bg-ink/80 backdrop-blur-md">
        <a
          href="#contenu"
          className="sr-only focus:not-sr-only focus:absolute focus:left-5 focus:top-2 focus:z-[60] focus:rounded-btn focus:bg-signal focus:px-4 focus:py-2 focus:text-ink"
        >
          Aller au contenu
        </a>

        <nav
          aria-label="Navigation principale"
          className="mx-auto flex h-full max-w-page items-center justify-between px-5 md:px-8"
        >
          <a
            ref={brandRef}
            href="#accueil"
            className="font-mono text-sm font-medium tracking-[0.12em] text-text"
          >
            <span aria-hidden="true">{site.brand}</span>
            <span className="sr-only">{site.name}, accueil</span>
          </a>

          <div className="hidden h-full items-center gap-1 lg:flex">
            {nav.map((item) => {
              const current = activeId === item.href.slice(1);
              return (
                <a
                  key={item.href}
                  href={item.href}
                  aria-current={current ? 'true' : undefined}
                  className={`flex h-full items-center border-b-2 px-3 text-sm transition-colors ${
                    current ? 'border-signal text-text' : 'border-transparent text-muted hover:text-text'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <a
              href="#contact"
              className="ml-3 inline-flex h-9 items-center rounded-btn border border-line px-4 text-sm font-medium text-text transition hover:border-signal/40"
            >
              Me contacter
            </a>
          </div>

          <button
            ref={toggleRef}
            type="button"
            className="grid h-11 w-11 place-items-center rounded-btn border border-line text-text lg:hidden"
            aria-expanded={open}
            aria-controls={menuId}
            aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={20} strokeWidth={1.5} /> : <Menu size={20} strokeWidth={1.5} />}
          </button>
        </nav>
      </header>

      {open ? (
        <div
          id={menuId}
          ref={menuRef}
          className="fixed inset-x-0 bottom-0 top-14 z-40 overflow-y-auto bg-ink px-5 py-6 lg:hidden"
        >
          <ul className="flex flex-col">
            {nav.map((item) => {
              const current = activeId === item.href.slice(1);
              return (
                <li key={item.href} className="border-b border-line">
                  <a
                    href={item.href}
                    aria-current={current ? 'true' : undefined}
                    className="flex items-baseline gap-4 py-4"
                    onClick={() => closeMenu(false)}
                  >
                    <span className="font-mono text-label text-signal" aria-hidden="true">
                      {sectionNumber(item.href.slice(1)) || '00'}
                    </span>
                    <span
                      className={`font-display text-3xl font-bold tracking-tight ${current ? 'text-signal' : 'text-text'}`}
                    >
                      {item.label}
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      ) : null}
    </>
  );
}

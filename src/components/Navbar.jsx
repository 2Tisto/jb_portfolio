import { useEffect, useId, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { nav, site } from '../data/site';

export default function Navbar({ activeId }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuId = useId();
  const toggleRef = useRef(null);
  const brandRef = useRef(null);
  const menuRef = useRef(null);

  const closeMenu = (restoreFocus = true) => {
    setOpen(false);
    if (restoreFocus) toggleRef.current?.focus();
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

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
      <div
        className="fixed inset-0 z-40 bg-black/75 lg:hidden"
        aria-hidden="true"
        onClick={() => closeMenu()}
      />
    ) : null}

    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 md:px-6 md:pt-5">
      <a
        href="#contenu"
        className="sr-only focus:not-sr-only focus:absolute focus:left-6 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-accent focus:px-4 focus:py-2 focus:text-ink"
      >
        Aller au contenu
      </a>

      <nav
        aria-label="Navigation principale"
        className={`mx-auto flex max-w-6xl items-center justify-between rounded-full border px-3 py-2 pl-5 shadow-lg shadow-black/20 transition ${
          scrolled || open ? 'border-white/10 bg-[#070a12]/80 backdrop-blur-xl' : 'border-white/10 bg-white/[0.04] backdrop-blur-md'
        }`}
      >
        <a ref={brandRef} href="#accueil" className="font-display text-sm font-bold tracking-tight text-white">
          {site.brand.split('.')[0]}
          <span className="text-accent">.dev</span>
        </a>

        <div className="hidden items-center gap-0.5 lg:flex">
          {nav.map((item) => {
            const current = activeId === item.href.slice(1);
            return (
              <a
                key={item.href}
                href={item.href}
                aria-current={current ? 'true' : undefined}
                className={`rounded-full px-2.5 py-1.5 text-sm transition ${
                  current ? 'bg-white text-ink' : 'text-slate-300 hover:text-white'
                }`}
              >
                {item.label}
              </a>
            );
          })}
          <a
            href="#contact"
            className="ml-1 hidden rounded-full bg-accent px-3.5 py-1.5 text-sm font-semibold text-ink transition hover:brightness-110 xl:inline-flex"
          >
            Me contacter
          </a>
        </div>

        <button
          ref={toggleRef}
          type="button"
          className="grid h-11 w-11 place-items-center rounded-full text-white lg:hidden"
          aria-expanded={open}
          aria-controls={menuId}
          aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {open ? (
        <div
          id={menuId}
          ref={menuRef}
          className="mx-auto mt-2 max-w-6xl rounded-3xl border border-white/10 bg-[#070a12] p-4 shadow-2xl shadow-black/60 lg:hidden"
        >
          <div className="flex flex-col gap-1">
            {nav.map((item) => {
              const current = activeId === item.href.slice(1);
              return (
                <a
                  key={item.href}
                  href={item.href}
                  aria-current={current ? 'true' : undefined}
                  className={`rounded-2xl px-4 py-3 text-base ${current ? 'bg-white text-ink' : 'text-white'}`}
                  onClick={() => closeMenu(false)}
                >
                  {item.label}
                </a>
              );
            })}
          </div>
        </div>
      ) : null}
    </header>
    </>
  );
}

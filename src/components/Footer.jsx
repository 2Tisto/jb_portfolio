import { ArrowUp } from 'lucide-react';
import { site } from '../data/site';

export default function Footer() {
  return (
    <footer className="border-t border-line py-6">
      <div className="mx-auto flex max-w-page flex-col gap-2 pl-5 pr-20 text-[15px] text-muted md:flex-row md:items-center md:justify-between md:gap-6 md:pl-8 xl:pr-8">
        <p>
          © {new Date().getFullYear()} {site.name}
        </p>
        <p>Pratique sur labs, CTF et systèmes autorisés uniquement.</p>
        <a href="#accueil" className="inline-flex items-center gap-1.5 text-text hover:text-signal">
          Haut de page
          <ArrowUp size={16} strokeWidth={1.5} aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}

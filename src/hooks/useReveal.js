import { useLayoutEffect, useRef } from 'react';

const ARM_EVENTS = ['scroll', 'wheel', 'touchmove', 'keydown'];

// Révèle un bloc une seule fois quand il entre dans l’écran (IntersectionObserver).
// Le contenu est visible par défaut : sans JavaScript, avec « réduire les animations »,
// ou sans interaction (impression, capture, robot), rien n’est masqué.
// Le bloc n’est préparé (état « pending ») qu’au premier défilement, s’il est encore hors écran.
export default function useReveal() {
  const ref = useRef(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    let observer = null;

    const isNear = () => el.getBoundingClientRect().top < window.innerHeight * 0.92;

    const show = () => {
      el.dataset.reveal = 'shown';
      observer?.disconnect();
      window.removeEventListener('scroll', check);
      window.removeEventListener('resize', check);
    };

    // Filet de sécurité : défilement rapide ou fenêtre agrandie.
    function check() {
      if (isNear()) show();
    }

    const arm = () => {
      ARM_EVENTS.forEach((name) => window.removeEventListener(name, arm));
      if (isNear()) return;
      el.dataset.reveal = 'pending';
      observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) show();
        },
        { threshold: 0.05, rootMargin: '0px 0px -8% 0px' },
      );
      observer.observe(el);
      window.addEventListener('scroll', check, { passive: true });
      window.addEventListener('resize', check);
    };

    ARM_EVENTS.forEach((name) => window.addEventListener(name, arm, { passive: true, once: true }));

    return () => {
      ARM_EVENTS.forEach((name) => window.removeEventListener(name, arm));
      observer?.disconnect();
      window.removeEventListener('scroll', check);
      window.removeEventListener('resize', check);
      el.dataset.reveal = 'shown';
    };
  }, []);

  return ref;
}

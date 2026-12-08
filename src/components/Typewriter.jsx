import { useEffect, useState } from 'react';

// Affiche le premier mot dès le chargement, puis fait défiler les suivants s’il y en a.
export default function Typewriter({ words, className = '' }) {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState(words[0] ?? '');
  const [deleting, setDeleting] = useState(false);
  const [reduced, setReduced] = useState(false);
  const animate = words.length > 1 && !reduced;

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const apply = () => setReduced(media.matches);
    apply();
    media.addEventListener('change', apply);
    return () => media.removeEventListener('change', apply);
  }, []);

  useEffect(() => {
    if (!animate) return undefined;

    const word = words[index % words.length];
    let delay = deleting ? 36 : 72;
    if (!deleting && text === word) delay = 1800;
    if (deleting && text === '') delay = 220;

    const id = window.setTimeout(() => {
      if (!deleting && text === word) {
        setDeleting(true);
        return;
      }
      if (deleting && text === '') {
        setDeleting(false);
        setIndex((i) => (i + 1) % words.length);
        return;
      }
      const nextLen = text.length + (deleting ? -1 : 1);
      setText(word.slice(0, nextLen));
    }, delay);

    return () => window.clearTimeout(id);
  }, [text, deleting, index, words, animate]);

  if (words.length === 0) return null;

  const shown = animate ? text : words[0];

  return (
    <span className={className}>
      <span aria-hidden="true">
        {shown}
        {reduced ? null : <span className="caret-blink text-accent" />}
      </span>
      <span className="sr-only">{words.join(', ')}</span>
    </span>
  );
}

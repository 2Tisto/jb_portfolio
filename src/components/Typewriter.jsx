import { useEffect, useState } from 'react';

export default function Typewriter({ words, className = '' }) {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState('');
  const [deleting, setDeleting] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const apply = () => setReduced(media.matches);
    apply();
    media.addEventListener('change', apply);
    return () => media.removeEventListener('change', apply);
  }, []);

  useEffect(() => {
    if (reduced || words.length === 0) return undefined;

    const word = words[index % words.length];
    let delay = deleting ? 36 : 72;
    if (!deleting && text === word) delay = 1300;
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
  }, [text, deleting, index, words, reduced]);

  if (words.length === 0) return null;

  const shown = reduced ? words[0] : text;

  return (
    <span className={className}>
      <span aria-hidden="true">
        {shown}
        {reduced ? null : <span className="cursor-blink text-accent" />}
      </span>
      <span className="sr-only">{words.join(', ')}</span>
    </span>
  );
}

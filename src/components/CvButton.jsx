import { Download } from 'lucide-react';
import { site } from '../data/site';

export default function CvButton({ className = '' }) {
  if (!site.cv) return null;

  const external = /^https?:\/\//i.test(site.cv);

  return (
    <a
      href={site.cv}
      className={className}
      {...(external
        ? { target: '_blank', rel: 'noopener noreferrer' }
        : { download: true })}
    >
      <Download size={16} aria-hidden="true" />
      Télécharger le CV
      {external ? <span className="sr-only"> (nouvel onglet)</span> : null}
    </a>
  );
}

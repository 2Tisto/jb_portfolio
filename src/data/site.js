// Données du portfolio. Un champ vide masque l’élément correspondant à l’écran :
// aucun lien mort, aucune section vide. N’ajouter que des informations vérifiées.

export const site = {
  firstName: 'Jean-Baptiste',
  lastName: 'Vignonfodo',
  name: 'Jean-Baptiste Vignonfodo',
  short: 'JBV',
  brand: 'JBV',
  email: 'jeanbaptistevignonfodo@gmail.com',
  // Ligne de positionnement unique, reprise partout (hero, titre, métadonnées, image de partage).
  role: 'Étudiant en Informatique & Télécoms (L3), orientation cybersécurité offensive (Red\u00a0Team)',
  // Fenêtre de stage, par exemple « Disponible pour un stage — été 2027 ». Vide = badge masqué.
  availability: '',
  location: 'Bénin',
  github: 'https://github.com/2Tisto',
  // URL du profil LinkedIn. Vide = lien masqué.
  linkedin: '',
  // Chemin du CV, par exemple "/cv.pdf" (fichier dans public/) ou une URL. Vide = bouton masqué.
  cv: '',
  // Portrait (chemin ou URL). Vide = pas d’image.
  portrait: '',
  tagline: 'Comprendre un système, le tester, puis aider à le durcir.',
};

// Trois paragraphes : parcours, méthode, objectif.
export const about = {
  paragraphs: [
    'Je me suis d’abord tourné vers les métiers du SOC et de l’analyse de sécurité. Aujourd’hui, je m’oriente vers la Red Team, la sécurité offensive, dont le test d’intrusion fait partie.',
    'Je m’intéresse aux systèmes qui tiennent sous contrainte : trafic réseau, sessions, authentification. J’apprends en construisant mes propres outils.',
    'Je cherche un stage au sein d’une équipe de sécurité, puis je prévois un master en cybersécurité.',
  ],
  ethics:
    'Je pratique uniquement sur des labs, des CTF ou des systèmes pour lesquels j’ai une autorisation explicite.',
};

// Fiche « À propos » : uniquement des informations absentes du terminal du hero.
// Une valeur vide masque la ligne (établissement non renseigné).
export const facts = [
  { label: 'Filière', value: 'Informatique et télécommunications' },
  { label: 'Établissement', value: '' },
  { label: 'Ensuite', value: 'Master en cybersécurité' },
  {
    label: 'Engagement',
    value: 'Chef du pôle Cybersécurité, Digital Innovation Club (DIC) de l’INSTI Lokossa, depuis avril 2026',
  },
];

// Lignes du terminal profil.txt du hero (clé : valeur). Faits déjà présents sur le site uniquement.
export const profile = [
  { key: 'cible', value: 'Red Team', accent: true },
  { key: 'formation', value: 'Licence en cours (L3), Informatique & Télécoms' },
  { key: 'lieu', value: 'Bénin' },
  { key: 'éthique', value: 'labs, CTF, systèmes autorisés' },
];

// Compétences : chaque étiquette est { label, proof }. `proof` = URL d’une preuve (dépôt, write-up…) :
// si elle est vide, l’étiquette n’est pas un lien et la section affiche une légende « En cours de consolidation ».
export const skills = [
  {
    name: 'Cybersécurité',
    hint: 'Orientation Red Team : tests d’intrusion, bonnes pratiques OWASP et audit réseau.',
    items: [{ label: 'Test d’intrusion', proof: '' }, { label: 'OWASP', proof: '' }, { label: 'Audit réseau', proof: '' }, { label: 'Linux', proof: '' }],
  },
  {
    name: 'Java / Spring',
    hint: 'Services, authentification, persistance.',
    items: [{ label: 'Spring Security', proof: '' }, { label: 'Multithreading', proof: '' }, { label: 'Hibernate', proof: '' }, { label: 'JWT', proof: '' }],
  },
  {
    name: 'PHP / Laravel',
    hint: 'API web et bonnes pratiques de sécurité applicative.',
    items: [{ label: 'Laravel', proof: '' }, { label: 'Secure coding', proof: '' }, { label: 'CSRF / XSS', proof: '' }, { label: 'MySQL', proof: '' }],
  },
  {
    name: 'C++ & réseau',
    hint: 'Programmation proche du réseau et de la mémoire.',
    items: [{ label: 'Sockets', proof: '' }, { label: 'TCP/IP', proof: '' }, { label: 'Pointeurs', proof: '' }, { label: 'Gestion mémoire', proof: '' }],
  },
];

// Fiche projet : problem, work, stack, result, et liens repo / demo / writeup.
// Un champ vide n’est pas affiché. « result » seulement s’il est vérifiable.
export const projects = [
  {
    id: '01',
    title: 'Packet sniffer C++',
    problem: 'Voir ce qui circule réellement sur un lien réseau.',
    work: 'Capture et décodage de paquets TCP/IP en temps réel.',
    stack: ['C++', 'Sockets', 'TCP/IP'],
    result: '',
    repo: '',
    demo: '',
    writeup: '',
  },
  {
    id: '02',
    title: 'Authentification centralisée Java',
    problem: 'Centraliser l’authentification et limiter les attaques par force brute.',
    work: 'Service d’authentification avec jetons JWT et protections contre la force brute.',
    stack: ['Java', 'Spring', 'JWT'],
    result: '',
    repo: '',
    demo: '',
    writeup: '',
  },
  {
    id: '03',
    title: 'Scanner PHP',
    problem: 'Repérer des injections SQL et des inclusions de fichiers (LFI) dans une application web.',
    work: 'Scan automatisé de ces deux familles de vulnérabilités.',
    stack: ['PHP', 'OWASP'],
    result: '',
    repo: '',
    demo: '',
    writeup: '',
  },
];

// Preuves, regroupées par catégorie. Chaque entrée : { title, issuer, distinction, date, id, url }.
// distinction : « Participation » ou « Réussite » (CTF) ; vide pour les certifications.
// url : lien de vérification ; vide = la ligne n’est pas un lien. Un champ vide n’est pas affiché.
// Aucun groupe = section et lien de menu masqués.
export const proofGroups = [
  {
    label: 'CTF',
    items: [
      {
        title: 'L3MON CTF 2026',
        issuer: 'TIFAC-CORE in Cyber Security',
        distinction: 'Participation',
        date: 'nov. 2026',
        id: 'L3M0N26-PAR-FPYFQ',
        url: '',
      },
      {
        title: 'CSCTF 2026 : Total Warfare',
        issuer: 'Chronos Security',
        distinction: 'Réussite',
        date: 'nov. 2026',
        id: 'csctf2026-302898a5283f5d2a',
        url: '',
      },
      {
        title: 'HackTheWeb 2026',
        issuer: 'Peshawar Pentesters',
        distinction: 'Participation',
        date: 'déc. 2026',
        id: '',
        url: '',
      },
    ],
  },
  {
    label: 'Certifications',
    items: [
      {
        title: 'Linux Essentials',
        issuer: 'Cisco Networking Academy',
        distinction: '',
        date: 'août 2026',
        id: '23493ab3-cec0-408d-ac59-d84f8675330e',
        url: '',
      },
      {
        title: 'Networking Basics',
        issuer: 'Cisco Networking Academy',
        distinction: '',
        date: 'août 2026',
        id: '0b4cf655-f0fe-4ae7-b9d0-a96f03ee6b2f',
        url: '',
      },
      {
        title: 'Python Fundamentals',
        issuer: 'Kaggle',
        distinction: '',
        date: 'avr. 2026',
        id: '',
        url: '',
      },
    ],
  },
];

// Write-ups : { title, category, date, tags: [], href }. Tableau vide = section et lien de menu masqués.
export const writeups = [];


const allNav = [
  { href: '#accueil', label: 'Accueil' },
  { href: '#apropos', label: 'À propos' },
  { href: '#competences', label: 'Compétences' },
  { href: '#projets', label: 'Projets' },
  { href: '#preuves', label: 'Preuves', show: proofGroups.some((group) => group.items.length > 0) },
  { href: '#writeups', label: 'Write-ups', show: writeups.length > 0 },
  { href: '#contact', label: 'Contact' },
];

export const nav = allNav.filter((item) => item.show !== false);

// Numéro des sections affiché devant chaque titre (01, 02, …), l’accueil n’est pas numéroté.
const numbered = nav.filter((item) => item.href !== '#accueil').map((item) => item.href.slice(1));

export function sectionNumber(id) {
  const index = numbered.indexOf(id);
  return index === -1 ? '' : String(index + 1).padStart(2, '0');
}

export const site = {
  firstName: 'Vignonfodo',
  lastName: 'Jean-Baptiste',
  name: 'Vignonfodo Jean-Baptiste',
  short: 'JB',
  brand: 'JB.dev',
  email: 'jeanbaptistevignonfodo@gmail.com',
  role: 'Cybersécurité — objectif pentester',
  availability: 'Disponible pour un stage — 2026',
  location: 'Bénin',
  // TODO: URL du profil GitHub
  github: '',
  // TODO: URL du profil LinkedIn
  linkedin: '',
  // TODO: lien ou fichier du CV
  cv: '',
  // TODO: portrait, s’il doit apparaître
  portrait: '',
  roles: ['OSINT', 'cryptographie'],
  summary:
    'Étudiant en troisième année de Licence Informatique et Télécommunications au Bénin. Le développement web et l’IA restent des intérêts secondaires.',
};

export const about = {
  lead:
    'Je construis ma pratique autour de la sécurité : comprendre un système, le tester, puis le durcir. Le diplôme de licence n’est pas encore obtenu.',
  paragraphs: [
    'Je m’intéresse aux systèmes qui tiennent sous contrainte — trafic, sessions, chiffrement. Moins de jargon, plus d’outils qui servent vraiment.',
    'Je me destinais d’abord aux rôles de SOC et d’analyste sécurité. Aujourd’hui, je vise les métiers du pentest.',
    'Je cherche un stage en 2026, au contact d’une équipe exigeante. Ensuite, je prévois un master en cybersécurité.',
  ],
};

export const facts = [
  { label: 'Formation', value: 'Licence, 3e année' },
  { label: 'Filière', value: 'Informatique et télécommunications' },
  { label: 'Diplôme', value: 'Pas encore obtenu' },
  { label: 'Suite', value: 'Master cybersécurité' },
];

export const highlights = [
  { label: 'Objectif', value: 'Pentester' },
  { label: 'Spécialités', value: 'OSINT · Cryptographie' },
  { label: 'En appui', value: 'Web · IA' },
  { label: 'Lieu', value: 'Bénin' },
];

export const skills = [
  {
    name: 'Cybersécurité',
    hint: 'Axe principal : tester, comprendre, durcir. OSINT et cryptographie au centre.',
    items: ['OSINT', 'AES / RSA', 'OWASP', 'Audit réseau', 'Linux'],
  },
  {
    name: 'Java / Spring',
    hint: 'Services, authentification, persistance.',
    items: ['Spring Security', 'Multithreading', 'Hibernate', 'JWT'],
  },
  {
    name: 'PHP / Laravel',
    hint: 'API web et bonnes pratiques de sécurité applicative.',
    items: ['Laravel', 'Secure coding', 'CSRF / XSS', 'MySQL'],
  },
  {
    name: 'C++ & réseau',
    hint: 'Quand il faut descendre près des sockets et de la mémoire.',
    items: ['Sockets', 'TCP/IP', 'Pointeurs', 'Memory management'],
  },
];

// TODO: ajouter un lien (dépôt ou démo) sur chaque projet lorsqu’il existe. Ne pas inventer d’URL.
export const projects = [
  {
    id: '01',
    title: 'Packet sniffer C++',
    desc: 'Capture et décodage de paquets TCP/IP en temps réel, pour voir ce qui circule vraiment sur un lien.',
    tags: ['C++', 'Sockets', 'Réseau'],
  },
  {
    id: '02',
    title: 'Auth centralisée Java',
    desc: 'Authentification avec chiffrement et protections contre la force brute — un vrai exercice d’architecture.',
    tags: ['Java', 'Spring', 'JWT'],
  },
  {
    id: '03',
    title: 'Scanner PHP',
    desc: 'Scan automatisé (SQLi, LFI) pour des audits internes : lire une app comme un attaquant, puis la corriger.',
    tags: ['PHP', 'Sécurité', 'OWASP'],
  },
];

export const nextSteps = [
  'Des APIs de production : auth, limites, observabilité.',
  'Des audits web OWASP sur de vrais codebases.',
  'Plus de C++ réseau, d’OSINT, de cryptographie et de Linux.',
];

export const nav = [
  { href: '#accueil', label: 'Accueil' },
  { href: '#apropos', label: 'À propos' },
  { href: '#competences', label: 'Compétences' },
  { href: '#projets', label: 'Projets' },
  { href: '#contact', label: 'Contact' },
];

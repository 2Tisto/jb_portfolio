export const site = {
  firstName: 'Vignonfodo',
  lastName: 'Jean-Baptiste',
  name: 'Vignonfodo Jean-Baptiste',
  short: 'JB',
  brand: 'JB.dev',
  email: 'jeanbaptistevignonfodo@gmail.com',
  role: 'Cybersécurité & développement backend',
  availability: 'Disponible pour un stage — 2026',
  location: 'Cotonou, Bénin',
  github: 'https://github.com/2Tisto',
  linkedin: 'https://www.linkedin.com/in/jean-baptiste-vignonfodo-32a968328/',
  // TODO: lien ou fichier du CV
  cv: '',
  // TODO: portrait, s’il doit apparaître
  portrait: '',
  roles: ['OSINT', 'cryptographie'],
  summary:
    'Basé à Cotonou. Licence professionnelle Informatique et Télécommunications à l’INSTI de Lokossa, de novembre 2024 à juillet 2027 (en cours).',
};

export const about = {
  lead:
    'Je construis ma pratique autour de la sécurité : comprendre un système, le tester, puis le durcir. Le diplôme de licence n’est pas encore obtenu.',
  paragraphs: [
    'Je suis en licence professionnelle Informatique et Télécommunications à l’Institut National de Technologie Industrielle (INSTI), à Lokossa.',
    'Je m’intéresse aux systèmes qui tiennent sous contrainte — trafic, sessions, chiffrement. Moins de jargon, plus d’outils qui servent vraiment.',
    'Je me destinais d’abord aux rôles de SOC et d’analyste sécurité. Aujourd’hui, je vise les métiers du pentest.',
    'Je cherche un stage en 2026, au contact d’une équipe exigeante. Ensuite, je prévois un master en cybersécurité.',
  ],
};

export const facts = [
  { label: 'Établissement', value: 'INSTI, Lokossa' },
  { label: 'Diplôme', value: 'Licence professionnelle' },
  { label: 'Filière', value: 'Informatique & Télécoms' },
  { label: 'Période', value: 'nov. 2024 – juil. 2027' },
];

export const highlights = [
  { label: 'Objectif', value: 'Pentester' },
  { label: 'Maintenant', value: 'Pôle cyber, DIC' },
  { label: 'Spécialités', value: 'OSINT · Cryptographie' },
  { label: 'Lieu', value: 'Cotonou' },
];

export const experience = [
  {
    role: 'Chef du pôle Cybersécurité',
    org: 'Digital Innovation Club (DIC) – INSTI Lokossa',
    dates: 'avril 2026 – aujourd’hui',
    meta: 'Lokossa · Hybride',
  },
  {
    role: 'Co-fondateur & Directeur des opérations de projet',
    org: 'Excellence Team Company',
    dates: 'décembre 2025 – aujourd’hui',
    meta: 'Temps partiel',
  },
  {
    role: 'Stage en cybersécurité',
    org: 'CodeAlpha',
    dates: '20 oct. – 20 nov.',
    meta: '',
    // Le site ne confirme pas l’année : « stage 2026 » désigne une disponibilité, pas ce stage.
    yearTodo: true,
  },
];

export const skills = [
  {
    name: 'Cybersécurité',
    hint: 'Axe principal : tester, comprendre, durcir. OSINT et cryptographie au centre.',
    items: ['OSINT', 'AES / RSA', 'OWASP', 'Audit réseau'],
  },
  {
    name: 'Linux',
    hint: 'Système, shell et ligne de commande.',
    items: ['Linux', 'Administration système', 'Bash', 'Ligne de commande'],
  },
  {
    name: 'Réseaux',
    hint: 'Adressage, protocoles, services de la couche application et sans-fil.',
    items: ['IPv4', 'TCP/IP', 'Protocoles', 'Couche application', 'Sans-fil'],
  },
  {
    name: 'C++',
    hint: 'Quand il faut descendre près des sockets et de la mémoire.',
    items: ['Sockets', 'Pointeurs', 'Memory management'],
  },
  {
    name: 'Python',
    hint: 'Langage et algorithmique, à côté du backend Java et PHP.',
    items: ['Python', 'Algorithmique'],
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
    name: 'Intelligence artificielle',
    hint: 'Intérêt secondaire : usages génératifs, pas le cœur du métier.',
    items: ['IA générative', 'Prompt engineering'],
  },
];

export const certificationGroups = [
  {
    id: 'cyber',
    label: 'Cybersécurité & CTF',
    items: [
      {
        title: 'CSCTF 2026 : Total Warfare',
        kind: 'Certificate of Achievement',
        org: 'Chronos Security',
        date: 'novembre 2026',
        href: 'https://certs.chronos-security.ro/verify/csctf2026-302898a5283f5d2a',
      },
      {
        title: 'L3MON CTF 2026',
        kind: 'Certificate of Participation',
        org: 'TIFAC-CORE in Cyber Security',
        date: 'novembre 2026',
        href: 'https://verify.l3m0nctf.xyz/L3M0N26-PAR-FPYFQ/certificate.pdf',
      },
      {
        title: 'HackTheWeb 2026',
        kind: 'Certificate of participation',
        org: 'Peshawar Pentesters',
        date: 'décembre 2026',
        href: '',
      },
    ],
  },
  {
    id: 'reseau',
    label: 'Linux & réseaux',
    items: [
      {
        title: 'Linux Essentials',
        kind: '',
        org: 'Cisco Networking Academy',
        date: 'août 2026',
        href: 'https://www.netacad.com/recognitions/verify/23493ab3-cec0-408d-ac59-d84f8675330e',
      },
      {
        title: 'Networking Basics',
        kind: '',
        org: 'Cisco Networking Academy',
        date: 'août 2026',
        href: 'https://www.netacad.com/recognitions/verify/0b4cf655-f0fe-4ae7-b9d0-a96f03ee6b2f',
      },
    ],
  },
  {
    id: 'data',
    label: 'Data & IA',
    items: [
      {
        title: 'Python Fundamentals',
        kind: '',
        org: 'Kaggle',
        date: 'avril 2026',
        href: 'https://www.kaggle.com/learn/certification/tistovignon/python',
      },
      {
        title: 'Big Data : Architectures Distribuées avec Hadoop et Spark',
        kind: '',
        org: 'StudyRaid',
        date: 'décembre 2026',
        href: 'https://app.studyraid.com/en/certificate/108362/c64b7a5c-953e-4594-8d91-5a3a8b9abbe6',
      },
      {
        title: 'Principes fondamentaux de l’Intelligence Artificielle',
        kind: '',
        org: 'Heure IA',
        date: 'décembre 2026',
        href: '',
      },
      {
        title: 'AI basics course',
        kind: 'Certificate of Achievement',
        org: 'MTN',
        date: 'novembre 2026',
        href: '',
      },
    ],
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
  { href: '#parcours', label: 'Parcours' },
  { href: '#competences', label: 'Compétences' },
  { href: '#certificats', label: 'Certificats' },
  { href: '#projets', label: 'Projets' },
  { href: '#contact', label: 'Contact' },
];

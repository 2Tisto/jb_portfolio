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
  summary:
    'Je m’oriente vers la Red Team, la sécurité offensive : comprendre un système, le tester, puis aider à le durcir.',
};

export const about = {
  lead:
    'Je construis ma pratique autour de la sécurité : comprendre un système, le tester, puis aider à le durcir.',
  paragraphs: [
    'Je m’intéresse aux systèmes qui tiennent sous contrainte : trafic réseau, sessions, chiffrement. J’apprends en construisant mes propres outils.',
    'Je me suis d’abord tourné vers les métiers du SOC et de l’analyse de sécurité. Aujourd’hui, je m’oriente vers la Red Team, la sécurité offensive, dont le test d’intrusion fait partie.',
    'Je cherche un stage au sein d’une équipe de sécurité, puis je prévois un master en cybersécurité.',
  ],
  ethics:
    'Je pratique uniquement sur des labs, des CTF ou des systèmes pour lesquels j’ai une autorisation explicite.',
};

export const facts = [
  { label: 'Formation', value: 'Licence en cours (3e année)' },
  { label: 'Filière', value: 'Informatique et télécommunications' },
  { label: 'Orientation', value: 'Red Team' },
  { label: 'Ensuite', value: 'Master en cybersécurité' },
];

// Lignes du terminal profil.txt du hero (clé : valeur). Faits déjà présents sur le site uniquement.
export const profile = [
  { key: 'cible', value: 'Red Team', accent: true },
  { key: 'focus', value: 'Sécurité offensive' },
  { key: 'formation', value: 'Licence en cours (L3), Informatique & Télécoms' },
  { key: 'lieu', value: 'Bénin' },
  { key: 'éthique', value: 'labs, CTF, systèmes autorisés' },
];

export const skills = [
  {
    name: 'Cybersécurité',
    hint: 'Orientation Red Team. Notions étudiées : OSINT, cryptographie (AES / RSA).',
    items: ['Test d’intrusion', 'OWASP', 'Audit réseau', 'Linux'],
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
    hint: 'Programmation proche du réseau et de la mémoire.',
    items: ['Sockets', 'TCP/IP', 'Pointeurs', 'Gestion mémoire'],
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
    work: 'Service d’authentification avec chiffrement, jetons JWT et protections contre la force brute.',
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

// { title, category, date, tags: [], href }. Tableau vide = section et lien de menu masqués.
export const certifications = [];

// { title, category, date, tags: [], href }. Tableau vide = section et lien de menu masqués.
export const writeups = [];

export const nextSteps = [
  'Des APIs de production : authentification, limites, observabilité.',
  'Des audits web OWASP sur des applications réelles, avec autorisation.',
  'Plus de C++ réseau et de Linux.',
];

const allNav = [
  { href: '#accueil', label: 'Accueil' },
  { href: '#apropos', label: 'À propos' },
  { href: '#competences', label: 'Compétences' },
  { href: '#projets', label: 'Projets' },
  { href: '#certificats', label: 'Certificats & CTF', show: certifications.length > 0 },
  { href: '#writeups', label: 'Write-ups', show: writeups.length > 0 },
  { href: '#contact', label: 'Contact' },
];

export const nav = allNav.filter((item) => item.show !== false);

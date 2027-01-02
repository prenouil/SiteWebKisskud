/**
 * Configuration centrale du site.
 * Toutes les informations "métier" (nom, coordonnées, navigation…) sont ici,
 * pour éviter de les dupliquer dans les pages et composants.
 * À compléter avec les spécifications de l'activité.
 */
export const site = {
  name: 'Carpe Lumen',
  description:
    "Carpe Lumen, conduite du changement et Lean management : mieux fonctionner, avec les moyens dont vous disposez aujourd'hui.",
  tagline: 'Performance durable, travail soutenable',
  /** Métier écrit en clair (décision du 02/01/2027) */
  metier: 'Conduite du changement · Lean management',
  /** Bénéfice, titre principal de l'accueil (décision du 02/01/2027) */
  mention: "Mieux fonctionner, avec les moyens dont vous disposez aujourd'hui.",
  /** Ce que fait Carpe Lumen, sous le titre (décision du 02/01/2027) */
  offre:
    "J'accompagne votre organisation de sa situation actuelle à une situation cible, construite avec vos équipes.",
  /** Signature (charte V2, décision du 18/12/2026 ; remplace l'accroche « Simplifier ce qui vous est complexe : votre entreprise », vécue comme accusatrice) */
  promesse: 'Discerner dans la complexité',
  /** Situation cible : on cible une situation, pas une population (décision du 18/12/2026) */
  situation: "Qu'une bonne journée de travail redevienne la règle",
  /** Ce que fait la méthode, en trois verbes (décision du 18/12/2026) */
  actions: 'rendre visible ce qui bloque, prioriser les actions, faire tenir les décisions',
  owner: 'Karine RENOUIL',
  role: 'Consultante · Black Belt en Lean Management',
  url: 'https://prenouil.github.io/SiteWebKisskud', // À remplacer par le domaine définitif (voir aussi astro.config.mjs)
  locale: 'fr_FR',
  lang: 'fr',
  /**
   * Lien public de la page de réservation Google Agenda (« agenda de rendez-vous »).
   * Tant qu'il est vide, les boutons « Prendre un rendez-vous » ne s'affichent pas.
   */
  booking: 'https://calendar.app.google/Mzmr5a8mUSnGwmiYA' as string,
  /**
   * Questionnaire BD de prise de contact (page /questionnaire, décision du 04/12/2026).
   * endpoint : adresse Formspree (ou équivalent) qui reçoit les réponses par e-mail.
   * Tant qu'il est vide, le questionnaire ouvre un e-mail pré-rempli, avec le résultat écrit en clair.
   */
  questionnaire: {
    endpoint: '' as string,
  },
  contact: {
    email: 'karine.renouil.pro@gmail.com',
    phone: '06 11 32 68 91',
    address: '',
  },
  social: {
    // facebook: 'https://facebook.com/...',
    // instagram: 'https://instagram.com/...',
    linkedin: 'https://www.linkedin.com/in/karinerenouil',
  } as Record<string, string>,
} as const;

export const navigation = [
  { label: 'Approche', href: '/#approche' },
  { label: 'Offres', href: '/#offres' },
  { label: 'Pour qui', href: '/#public' },
  { label: 'Parcours', href: '/#parcours' },
  { label: 'Contact', href: '/#contact' },
] as const;

// app/lib/whatsapp/knowledge.ts
// Base de connaissances structurée — extraite des vraies pages ISI Impact
// + foire aux questions (Q/R directes) utilisée par l'assistant WhatsApp.

export interface DirectQA {
  question: string;
  answer: string;
  tags?: string[];
}

export interface TestQuestion {
  question: string;
  /** Mot-clé qui doit apparaître dans la réponse directe attendue (script de test). */
  expect: string;
}

export const KNOWLEDGE = {
  cabinet: {
    nom: "ISI Impact",
    fondateur: "Jean-Noël Géhy",
    expertise: "Cabinet de conseil, formation et coaching en leadership & management",
    experience: "12+ ans d'expérience terrain (direction d'un programme socio-éducatif en Haïti)",
    mission:
      "Accompagner chaque individu et équipe à dépasser le doute et concrétiser leurs objectifs : libérer les blocages décisionnels, poser des procédures claires et piloter l'avenir avec confiance.",
    vision:
      "Devenir le partenaire de confiance pour le leadership et l'épanouissement personnel.",
    valeurs: [
      "Bienveillance & intégrité : cadre d'écoute confidentiel, sans jugement.",
      "Méthodes adaptées : programmes flexibles et accessibles, pensés pour les réalités locales et la diaspora.",
      "Centré sur l'humain : chaque personne a un potentiel unique à libérer.",
      "Résultats concrets : chaque séance vise une avancée réelle.",
    ],
    domaines: [
      "Leadership",
      "Transformation digitale",
      "Management",
      "Innovation",
      "Finance",
      "Entrepreneuriat",
      "Intelligence artificielle",
      "Gouvernance",
    ],
    telephone: "+393755587919",
    whatsapp: "+393755587919",
    email: "gehyisiimapct@gmail.com",
    localisation: "Milan, Italie — accompagnement en ligne (visioconférence) et formats présentiel/hybride selon les programmes.",
    horaires: "Lundi au vendredi, 08h00 – 18h00 (heure de Paris / Rome). Fermé le week-end et jours fériés.",
    delaiReponse: "Réponse sous 24h ouvrées maximum.",
    langues: "Français",
    site: "https://isiimpact.com",
  },

  services: [
    {
      titre: "Coaching individuel",
      description:
        "Un accompagnement personnalisé et confidentiel pour surmonter le doute, débloquer la prise de décision et libérer votre potentiel.",
      pourQui: "Jeunes professionnels, entrepreneurs, managers, dirigeants.",
      lien: "/rendez-vous",
    },
    {
      titre: "Formation en groupe",
      description:
        "Des sessions pratiques et ateliers dynamiques pour développer des procédures claires, renforcer le travail d'équipe et booster les compétences.",
      pourQui: "Équipes, entreprises, organisations, groupes de jeunes et entrepreneurs.",
      lien: "/formations",
    },
    {
      titre: "Leadership & Management",
      description:
        "Développer une posture de leader inspirant, capable de fixer le cap, motiver les équipes vers des objectifs ambitieux et piloter le changement.",
      pourQui: "Managers, dirigeants, chefs d'équipe.",
      lien: "/rendez-vous",
    },
    {
      titre: "Développement personnel",
      description:
        "Vaincre la peur, éliminer les croyances limitantes et installer le bon état d'esprit pour concrétiser vos projets et vos rêves.",
      pourQui: "Jeunes, professionnels, toute personne en quête de confiance et de clarté.",
      lien: "/rendez-vous",
    },
    {
      titre: "Conseil en procédures & structuration",
      description:
        "Mettre en place des mécanismes organisationnels clairs et des procédures pour fluidifier les opérations et sécuriser les décisions.",
      pourQui: "Entreprises, organisations, équipes en croissance.",
      lien: "/rendez-vous",
    },
    {
      titre: "Vente d'E-books & Ressources",
      description:
        "Des guides pratiques téléchargeables pour se former en toute autonomie sur le leadership, la stratégie, l'innovation et la transformation digitale.",
      pourQui: "Tout public souhaitant apprendre en autonomie.",
      lien: "/shop",
    },
  ],

  approche: [
    "01 — Écouter & Comprendre : comprendre vos enjeux, votre contexte et vos ambitions.",
    "02 — Analyser & Diagnostiquer : identifier les leviers de transformation.",
    "03 — Concevoir & Co-construire : bâtir des solutions adaptées et innovantes.",
    "04 — Accompagner & Exécuter : mise en œuvre rigoureuse et engagement.",
    "05 — Mesurer & Pérenniser : mesurer les résultats et capitaliser pour un impact durable.",
  ],

  formations: [
    {
      titre: "Leadership Exécutif & Management Stratégique",
      categorie: "Leadership",
      duree: "5 jours (30h)",
      format: "Présentiel / Hybride",
      niveau: "Dirigeants & Managers",
      description:
        "Renforcer votre posture de leader, affiner votre vision stratégique et développer votre capacité à piloter le changement.",
      pointsForts: ["Études de cas réels", "Coaching individuel inclus", "Attestation certifiante"],
      certifiante: true,
    },
    {
      titre: "Conception & Élaboration d'une Stratégie Gagnante",
      categorie: "Stratégie",
      duree: "3 jours (18h)",
      format: "Présentiel / En ligne",
      niveau: "Cadres dirigeants & Entrepreneurs",
      description:
        "Maîtriser les outils d'analyse stratégique, la cartographie des risques et l'alignement des objectifs organisationnels.",
      pointsForts: ["Matrice d'analyse ISI", "Roadmap d'exécution sur 90 jours", "Modèles téléchargeables"],
      certifiante: true,
    },
    {
      titre: "Pilotage de la Transformation Digitale & IA",
      categorie: "Digital",
      duree: "4 jours (24h)",
      format: "Hybride",
      niveau: "Chefs de projet & DSI",
      description:
        "Comprendre les opportunités de l'IA et des nouvelles technologies pour automatiser et moderniser vos processus d'affaires.",
      pointsForts: ["Cas d'usage IA pratiques", "Audit de maturité digitale", "Certification de compétences"],
      certifiante: true,
    },
    {
      titre: "Communication d'Influence & Prise de Parole",
      categorie: "Communication",
      duree: "2 jours (12h)",
      format: "Présentiel (atelier intensif)",
      niveau: "Tous professionnels",
      description:
        "Développer votre charisme, captiver votre auditoire et convaincre avec assurance lors de vos présentations stratégiques.",
      pointsForts: ["Mises en situation vidéo", "Feedbacks personnalisés", "Techniques d'art oratoire"],
      certifiante: false,
    },
    {
      titre: "Gestion Financière pour Décideurs Non-Financiers",
      categorie: "Finance",
      duree: "3 jours (18h)",
      format: "En ligne / Présentiel",
      niveau: "Managers & Directeurs fonctionnels",
      description:
        "Décoder les états financiers, maîtriser le budget et prendre des décisions éclairées pour la rentabilité de votre structure.",
      pointsForts: ["Analyse de bilans réels", "Tableaux de bord Excel/Power BI", "Exercices appliqués"],
      certifiante: true,
    },
    {
      titre: "Gouvernance d'Entreprise & Management des Risques",
      categorie: "Gouvernance",
      duree: "4 jours (24h)",
      format: "Présentiel",
      niveau: "Membres de conseil d'administration & Dirigeants",
      description:
        "Structurer les organes de gouvernance, assurer la conformité et anticiper les risques stratégiques et opérationnels.",
      pointsForts: ["Standards internationaux", "Guide des meilleures pratiques", "Networking exécutif"],
      certifiante: true,
    },
  ],

  formationsSurMesure: {
    profils: [
      "Jeunes & particuliers : dépasser la peur du lendemain, poser des bases solides et concrétiser vos projets.",
      "Entrepreneurs & managers : clarifier le processus décisionnel, installer des procédures efficaces, développer un leadership impactant.",
      "Organisations & équipes : formations en groupe sur mesure pour fédérer les collaborateurs et instaurer une culture de la performance.",
    ],
    etapes: [
      "1. Prise de rendez-vous : vous choisissez un créneau avec un conseiller.",
      "2. Échange & diagnostic : identification de vos doutes, freins décisionnels et objectifs.",
      "3. Programme sur mesure : définition du parcours (coaching individuel ou atelier en groupe).",
      "4. Accompagnement & résultats : suivi bienveillant jusqu'à la réussite de votre projet.",
    ],
  },

  ebooks: [
    {
      titre: "Leadership Impactant",
      sousTitre: "Pour un futur durable",
      prix: "18 EUR (2 500 HTG)",
      format: "PDF — 120 pages",
      disponible: false,
      description:
        "Les clés du leadership transformationnel : vision, intelligence relationnelle, culture d'excellence et décisions à fort impact.",
    },
    {
      titre: "Stratégie Gagnante",
      sousTitre: "Bâtir une stratégie qui dure",
      prix: "18 EUR (2 500 HTG)",
      format: "PDF — 95 pages",
      disponible: false,
      description:
        "Méthodologie pas à pas pour construire et exécuter une stratégie d'entreprise robuste (analyse, positionnement, KPI, plan 90 jours).",
    },
    {
      titre: "L'Innovation au Service de la Croissance",
      sousTitre: "",
      prix: "18 EUR (2 500 HTG)",
      format: "PDF — 110 pages",
      disponible: false,
      description:
        "Comment intégrer l'innovation dans votre organisation : mindset, Design Thinking, prototypage et culture d'innovation.",
    },
    {
      titre: "Réussir sa Transformation Digitale",
      sousTitre: "",
      prix: "18 EUR (2 500 HTG)",
      format: "PDF — 130 pages",
      disponible: false,
      description:
        "Guide complet pour piloter la transformation digitale : processus, IA et automation, conduite du changement, sécurité des données.",
    },
  ],

  rdv: {
    description:
      "Prise de rendez-vous en ligne 24h/24. Un entretien diagnostic gratuit de 30 minutes est proposé pour clarifier vos besoins.",
    types: [
      { titre: "Entretien diagnostic gratuit", duree: "30 minutes", format: "En ligne" },
      { titre: "Consultation stratégique", duree: "45 minutes", format: "En ligne" },
      { titre: "Coaching exécutif", duree: "60 minutes", format: "En ligne" },
      { titre: "Diagnostic organisationnel", duree: "60 minutes", format: "En ligne" },
      { titre: "Discussion de partenariat", duree: "30 minutes", format: "En ligne" },
    ],
    lien: "/rendez-vous",
    fuseau: "Europe/Rome (Paris/Rome)",
  },

  webinaires: {
    description:
      "Webinaires (masterclass) en direct avec Jean-Noël Géhy sur le leadership, le management et le développement personnel : 60 minutes + questions/réponses, 100% gratuit sur inscription.",
    inscription: "Inscription gratuite en ligne, les dates sont affichées sur la page webinaire.",
    lien: "/webinaire",
  },

  guideGratuit: {
    description: "Guide pratique gratuit à télécharger sur https://isiimpact.com/guide-gratuit",
  },
};

// ─── Questions / Réponses directes ───────────────────────────────────────────
// Utilisées comme référence pour l'assistant (répondre de façon fiable et concise)
// et comme secours local si le LLM est indisponible.
export const DIRECT_QA: DirectQA[] = [
  {
    question: "Quels services proposez-vous ?",
    answer:
      "ISI Impact propose : coaching individuel, formation en groupe, leadership & management, développement personnel, conseil en procédures & structuration, et des e-books / ressources pratiques. Dites-moi votre besoin et je vous oriente.",
    tags: ["services", "proposez", "offres", "accompagnement"],
  },
  {
    question: "Qui est Jean-Noël Géhy ?",
    answer:
      "Jean-Noël Géhy est le fondateur d'ISI Impact, expert en leadership & management. Il a œuvré 12 ans comme directeur d'un programme socio-éducatif en Haïti, accompagnant jeunes, employés et entrepreneurs à dépasser le doute et concrétiser leurs projets.",
    tags: ["fondateur", "jean", "noel", "gehy", "qui", "directeur"],
  },
  {
    question: "Qu'est-ce qu'ISI Impact ?",
    answer:
      "ISI Impact est un cabinet de conseil, formation et coaching en leadership & management. Sa mission : aider les jeunes, entrepreneurs et dirigeants à surmonter les blocages décisionnels, poser des procédures claires et concrétiser leurs objectifs.",
    tags: ["isi", "impact", "cabinet", "presentation", "mission"],
  },
  {
    question: "Comment se déroule un coaching individuel ?",
    answer:
      "Le coaching individuel est un accompagnement personnalisé et confidentiel pour surmonter le doute, débloquer la prise de décision et libérer votre potentiel. Tout commence par un échange gratuit de 30 min : https://isiimpact.com/rendez-vous",
    tags: ["coaching", "individuel", "deroule", "seance", "comment"],
  },
  {
    question: "Combien coûte un coaching ou quels sont vos tarifs ?",
    answer:
      "Les tarifs dépendent de votre situation et du type d'accompagnement : je ne peux pas donner de prix précis ici. Je vous invite à l'entretien diagnostic gratuit de 30 minutes avec Jean-Noël Géhy, puis une proposition personnalisée vous sera faite : https://isiimpact.com/rendez-vous",
    tags: ["prix", "tarif", "cout", "combien", "budget"],
  },
  {
    question: "Combien coûte une formation ?",
    answer:
      "Les tarifs des formations sont établis sur devis selon le programme, le format et le nombre de participants. Réservez un échange gratuit pour recevoir une proposition adaptée : https://isiimpact.com/rendez-vous",
    tags: ["prix", "tarif", "formation", "cout", "devis"],
  },
  {
    question: "Quelles formations proposez-vous ?",
    answer:
      "Nous proposons 6 programmes : Leadership Exécutif & Management Stratégique ; Stratégie Gagnante ; Transformation Digitale & IA ; Communication d'Influence ; Gestion Financière pour Décideurs ; Gouvernance d'Entreprise & Management des Risques. Détails : https://isiimpact.com/formations",
    tags: ["formations", "programmes", "catalogue"],
  },
  {
    question: "Quelles sont les formations certifiantes ?",
    answer:
      "5 programmes sur 6 délivrent une certification : Leadership Exécutif, Stratégie Gagnante, Transformation Digitale & IA, Gestion Financière et Gouvernance d'Entreprise. Seule la formation Communication d'Influence est non certifiante (attestation de participation).",
    tags: ["certifiant", "certifiante", "certification", "attestation"],
  },
  {
    question: "Combien de temps dure une formation / quelle est la durée des formations ?",
    answer:
      "Les formations durent de 2 à 5 jours (12h à 30h) : 2 jours pour Communication d'Influence, 3 jours pour Stratégie Gagnante et Gestion Financière, 4 jours pour Transformation Digitale et Gouvernance, 5 jours pour Leadership Exécutif.",
    tags: ["duree", "dure", "temps", "jours", "heures", "combien", "formations", "formation"],
  },
  {
    question: "Les formations sont-elles en ligne ou en présentiel ?",
    answer:
      "Selon le programme : présentiel, hybride ou en ligne (voir le catalogue : https://isiimpact.com/formations). Les rendez-vous de coaching et de diagnostic se font en visioconférence.",
    tags: ["presentiel", "ligne", "hybride", "visio", "distance"],
  },
  {
    question: "Proposez-vous des formations sur mesure pour entreprises ou équipes ?",
    answer:
      "Oui ! Nous concevons des programmes sur mesure pour les organisations et équipes : diagnostic, parcours adapté, accompagnement et suivi. Décrivez-moi votre besoin ou réservez un échange : https://isiimpact.com/rendez-vous",
    tags: ["sur", "mesure", "entreprise", "equipe", "organisation", "personnalise"],
  },
  {
    question: "Comment prendre rendez-vous ?",
    answer:
      "Vous pouvez réserver un créneau en ligne 24h/24, en 3 étapes simples, ici : https://isiimpact.com/rendez-vous (créneau confirmé par e-mail).",
    tags: ["rendez", "rdv", "reserver", "creneau", "agenda"],
  },
  {
    question: "Le premier rendez-vous est-il gratuit ?",
    answer:
      "Oui, un entretien diagnostic gratuit de 30 minutes est proposé pour comprendre votre besoin. Réservez-le ici : https://isiimpact.com/rendez-vous",
    tags: ["gratuit", "premier", "rendez", "diagnostic", "decouverte"],
  },
  {
    question: "Quels types de rendez-vous proposez-vous ?",
    answer:
      "Entretien diagnostic gratuit (30 min), consultation stratégique (45 min), coaching exécutif (60 min), diagnostic organisationnel (60 min) et discussion de partenariat (30 min). Tous en ligne : https://isiimpact.com/rendez-vous",
    tags: ["types", "rendez", "consultation", "coaching", "executif", "partenariat"],
  },
  {
    question: "Comment ça se passe après ma prise de contact ?",
    answer:
      "1) Vous choisissez un créneau de rendez-vous, 2) nous faisons un échange & diagnostic de vos besoins, 3) nous définissons un programme sur mesure (coaching individuel ou atelier en groupe), 4) nous vous accompagnons jusqu'aux résultats.",
    tags: ["apres", "processus", "etapes", "deroulement", "contact"],
  },
  {
    question: "Quels sont vos e-books disponibles ?",
    answer:
      "4 e-books sont prévus : Leadership Impactant, Stratégie Gagnante, L'Innovation au Service de la Croissance et Réussir sa Transformation Digitale — 18 EUR (2 500 HTG) en PDF. Ils sont en cours de préparation (bientôt disponibles) : https://isiimpact.com/shop",
    tags: ["ebook", "ebooks", "livres", "boutique", "guides"],
  },
  {
    question: "Comment acheter un e-book ?",
    answer:
      "Rendez-vous sur la boutique https://isiimpact.com/shop. Le paiement par carte se fait en ligne (Chariow). Pour Haïti, la commande directe par WhatsApp est recommandée (MonCash / Unitransfer) : +393755587919.",
    tags: ["acheter", "commander", "paiement", "ebook", "moncash", "chariow"],
  },
  {
    question: "Quand les e-books seront-ils disponibles ?",
    answer:
      "Les e-books ne sont pas encore en vente, aucune date officielle n'est annoncée. Laissez-moi votre nom et votre e-mail (ou surveillez https://isiimpact.com/shop) pour être prévenu de leur sortie.",
    tags: ["quand", "disponible", "sortie", "ebook", "bientot"],
  },
  {
    question: "Avez-vous des webinaires ?",
    answer:
      "Oui, des masterclass en direct avec Jean-Noël Géhy : 60 minutes + questions/réponses, 100% gratuites sur inscription. Les prochaines dates et l'inscription sont ici : https://isiimpact.com/webinaire",
    tags: ["webinaire", "masterclass", "en", "direct", "gratuit"],
  },
  {
    question: "Avez-vous un guide gratuit ?",
    answer:
      "Oui, un guide pratique gratuit est disponible ici : https://isiimpact.com/guide-gratuit",
    tags: ["guide", "gratuit", "ressource", "telecharger"],
  },
  {
    question: "Où êtes-vous basés ? Travaillez-vous à distance ?",
    answer:
      "ISI Impact est basé à Milan, Italie. L'accompagnement se fait en ligne (visioconférence) et les formations peuvent être en ligne, hybrides ou en présentiel selon le programme.",
    tags: ["ou", "base", "milan", "italie", "distance", "ligne", "adresse", "situes", "situe", "localisation"],
  },
  {
    question: "Parlez-vous français ?",
    answer: "Oui, l'accompagnement et les échanges se font en français.",
    tags: ["francais", "langue", "langues"],
  },
  {
    question: "Quels sont vos horaires d'ouverture ?",
    answer:
      "L'équipe est disponible du lundi au vendredi, de 08h00 à 18h00 (heure de Paris / Rome), hors week-end et jours fériés. Écrivez-moi quand vous voulez, je prends votre message.",
    tags: ["horaires", "ouverture", "heure", "disponible"],
  },
  {
    question: "Sous quel délai répondez-vous ?",
    answer: "Notre équipe s'engage à répondre sous 24h ouvrées maximum.",
    tags: ["delai", "reponse", "rapidement", "24h"],
  },
  {
    question: "Comment vous contacter ?",
    answer:
      "Téléphone / WhatsApp : +393755587919 — E-mail : gehyisiimapct@gmail.com — Formulaire : https://isiimpact.com/contact",
    tags: ["contact", "telephone", "email", "joindre", "whatsapp"],
  },
  {
    question: "Quels profils accompagnez-vous ?",
    answer:
      "Jeunes et particuliers, entrepreneurs et indépendants, managers et dirigeants, organisations et équipes. Chaque parcours est adapté à votre profil et à votre réalité.",
    tags: ["profils", "pour", "qui", "entrepreneurs", "jeunes", "dirigeants"],
  },
  {
    question: "Accompagnez-vous les entreprises et les organisations ?",
    answer:
      "Oui : diagnostic organisationnel, conseil en procédures & structuration, formations sur mesure et gouvernance pour les dirigeants et les équipes. Réservez un échange : https://isiimpact.com/rendez-vous",
    tags: ["entreprise", "organisation", "equipe", "diagnostic"],
  },
  {
    question: "Quels sont vos domaines d'expertise ?",
    answer:
      "Leadership, management, transformation digitale, intelligence artificielle, innovation, finance, entrepreneuriat et gouvernance.",
    tags: ["domaines", "expertise", "specialites"],
  },
  {
    question: "Puis-je suivre un accompagnement depuis un autre pays ?",
    answer:
      "Oui, ISI Impact accompagne des personnes et des équipes à distance (visioconférence), notamment la diaspora et les professionnels à l'étranger. Réservez un créneau : https://isiimpact.com/rendez-vous",
    tags: ["pays", "etranger", "diaspora", "international", "distance"],
  },
  {
    question: "Comment se déroule une formation en groupe ?",
    answer:
      "Les formations en groupe reposent sur des cas pratiques, des exercices et des outils directement applicables. Le format (en ligne, hybride ou présentiel) et le programme sont adaptés à votre équipe.",
    tags: ["formation", "groupe", "atelier", "equipe"],
  },
  {
    question: "Faites-vous du coaching pour les dirigeants ?",
    answer:
      "Oui, nous proposons du coaching exécutif (séances de 60 min en ligne) et du leadership exécutif pour les dirigeants et managers qui veulent renforcer leur posture et piloter le changement.",
    tags: ["dirigeants", "executif", "coaching", "manager"],
  },
  {
    question: "Je veux parler à un humain / être rappelé",
    answer:
      "Avec plaisir. Merci de me préciser votre prénom, votre besoin et le meilleur moment pour être rappelé (ou votre e-mail). Nous vous recontactons sous 24h ouvrées au +393755587919.",
    tags: ["humain", "rappel", "appeler", "conseiller", "urgence"],
  },
];

// ─── Normalisation & détection simple ────────────────────────────────────────
export function normalizeText(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

const STOPWORDS = new Set([
  "les", "des", "une", "pour", "avec", "dans", "sur", "est", "que", "qui",
  "quoi", "comment", "votre", "vous", "nous", "mon", "mes", "vos", "aux",
  "pas", "par", "plus", "sont", "mais", "une", "ses", "leur", "vous",
  "quel", "quelle", "quels", "quelles", "avez", "fait", "faire", "peut",
  "puis", "suis", "etre", "avoir", "vos", "notre", "votre",
]);

export function tokenize(text: string): string[] {
  return normalizeText(text)
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter(w => w.length > 2 && !STOPWORDS.has(w))
    .map(w => (w.length > 4 && w.endsWith("s") ? w.slice(0, -1) : w));
}

/** Détecte le service qui intéresse le prospect (pour alimenter les leads). */
export function detectServiceInterest(text: string): string | null {
  const t = normalizeText(text);
  if (/(webinaire|masterclass)/.test(t)) return "Webinaire";
  if (/(ebook|e-book|livre|guide|boutique|bundle)/.test(t)) return "E-books & Ressources";
  if (/(formation|atelier|equipe|entreprise|sur mesure)/.test(t)) return "Formation";
  if (/(coaching|coach|executif|executif)/.test(t)) return "Coaching individuel";
  if (/(leadership|management|manager|dirigeant)/.test(t)) return "Leadership & Management";
  if (/(developpement personnel|confiance|mindset|peur|doute|motivation)/.test(t)) return "Développement personnel";
  if (/(procedure|structuration|organisation|gouvernance|process)/.test(t)) return "Conseil en procédures & structuration";
  if (/(strategie|diagnostic)/.test(t)) return "Stratégie & diagnostic";
  return null;
}

/** Recherche une réponse directe par mots-clés (secours local sans LLM). */
export function findDirectAnswer(text: string): DirectQA | null {
  const qTokens = new Set(tokenize(text));
  if (qTokens.size === 0) return null;

  let best: { score: number; item: DirectQA } | null = null;

  for (const item of DIRECT_QA) {
    const hayTokens = new Set(tokenize(`${item.question} ${(item.tags ?? []).join(" ")}`));
    if (hayTokens.size === 0) continue;

    let overlap = 0;
    for (const token of hayTokens) {
      if (qTokens.has(token)) overlap++;
    }
    const score = overlap / Math.min(qTokens.size, 4);
    if (score > (best?.score ?? 0)) best = { score, item };
  }

  return best && best.score >= 0.5 ? best.item : null;
}

// ─── Contextes prêts pour le prompt LLM ──────────────────────────────────────
export function buildKnowledgeContext(): string {
  const c = KNOWLEDGE.cabinet;

  const services = KNOWLEDGE.services
    .map(s => `- ${s.titre} : ${s.description} Pour : ${s.pourQui} Lien : https://isiimpact.com${s.lien}`)
    .join("\n");

  const formations = KNOWLEDGE.formations
    .map(
      f =>
        `- ${f.titre} (${f.categorie}) — ${f.duree}, ${f.format}, pour ${f.niveau}. ` +
        `${f.description} Points forts : ${f.pointsForts.join(", ")}. ` +
        `${f.certifiante ? "Certifiante." : "Non certifiante."}`
    )
    .join("\n");

  const ebooks = KNOWLEDGE.ebooks
    .map(
      e =>
        `- ${e.titre}${e.sousTitre ? ` — ${e.sousTitre}` : ""} : ${e.prix}, ${e.format}. ` +
        `${e.description} ${e.disponible ? "Disponible." : "Bientôt disponible (pas encore en vente)."}`
    )
    .join("\n");

  const rdvTypes = KNOWLEDGE.rdv.types
    .map(r => `- ${r.titre} : ${r.duree}, ${r.format}`)
    .join("\n");

  return `## FICHE ISI IMPACT
Nom : ${c.nom} — Fondateur : ${c.fondateur} (${c.expertise})
Expérience : ${c.experience}
Mission : ${c.mission}
Valeurs : ${c.valeurs.join(" ")}
Domaines : ${c.domaines.join(", ")}
Localisation : ${c.localisation}
Horaires : ${c.horaires}
Délai de réponse : ${c.delaiReponse}
Langues : ${c.langues}
Téléphone / WhatsApp : ${c.telephone}
E-mail : ${c.email}
Site : ${c.site}

## SERVICES
${services}

## APPROCHE ISI IMPACT
${KNOWLEDGE.approche.join("\n")}

## FORMATIONS (catalogue : https://isiimpact.com/formations)
${formations}

## FORMATIONS SUR MESURE
Profils : ${KNOWLEDGE.formationsSurMesure.profils.join(" | ")}
Étapes : ${KNOWLEDGE.formationsSurMesure.etapes.join(" | ")}

## E-BOOKS (boutique : https://isiimpact.com/shop)
${ebooks}
Paiement : carte via Chariow en ligne ; pour Haïti, commande WhatsApp recommandée (MonCash / Unitransfer).

## RENDEZ-VOUS (https://isiimpact.com/rendez-vous)
${KNOWLEDGE.rdv.description}
${rdvTypes}
Fuseau : ${KNOWLEDGE.rdv.fuseau}

## WEBINAIRES (https://isiimpact.com/webinaire)
${KNOWLEDGE.webinaires.description} ${KNOWLEDGE.webinaires.inscription}

## RESSOURCE GRATUITE
${KNOWLEDGE.guideGratuit.description}`;
}

export function buildDirectQaContext(): string {
  return DIRECT_QA
    .map(q => `Q : ${q.question}\nR : ${q.answer}`)
    .join("\n\n");
}

// ─── Messages statiques WhatsApp ─────────────────────────────────────────────
export function buildWelcomeMessage(mode: "OFFLINE" | "BUSY"): string {
  if (mode === "OFFLINE") {
    return (
      `Bonjour ! 👋 Je suis l'assistant ISI Impact.\n\n` +
      `Jean-Noël Géhy et son équipe ne sont pas disponibles pour le moment.\n\n` +
      `Pour vous aider au mieux, pourriez-vous me préciser :\n` +
      `1️⃣ Votre prénom et nom\n` +
      `2️⃣ Votre besoin (coaching, formation, e-book, autre)\n\n` +
      `Un consultant vous rappellera dès que possible. Merci ! 🙏`
    );
  }
  return (
    `Bonjour ! 👋 Je suis l'assistant ISI Impact.\n\n` +
    `Comment puis-je vous aider aujourd'hui ?\n\n` +
    `• 📅 Prendre un rendez-vous\n` +
    `• 📚 Découvrir nos services\n` +
    `• 🎓 Nos formations certifiantes\n` +
    `• 📖 Nos e-books\n` +
    `• 🖥️ Nos webinaires gratuits\n\n` +
    `Tapez votre question ou choisissez une option.`
  );
}

export function buildServiceResponse(keyword: string): string | null {
  const kw = normalizeText(keyword);

  if (kw.includes("rdv") || kw.includes("rendez") || kw.includes("reserver")) {
    return (
      `📅 *Prise de rendez-vous*\n\n` +
      `Vous pouvez réserver votre créneau directement en ligne :\n` +
      `👉 https://isiimpact.com/rendez-vous\n\n` +
      `Un entretien diagnostic gratuit de 30 min est proposé. Les séances se déroulent en visioconférence (fuseau Europe/Rome).`
    );
  }

  if (kw.includes("coaching") || kw.includes("accompagnement")) {
    return (
      `🎯 *Coaching individuel*\n\n` +
      `${KNOWLEDGE.services[0].description}\n\n` +
      `Pour démarrer : https://isiimpact.com/rendez-vous`
    );
  }

  if (kw.includes("formation") || kw.includes("groupe")) {
    return (
      `👥 *Formations ISI Impact*\n\n` +
      `6 programmes certifiants en leadership, stratégie, digital & IA, communication, finance et gouvernance.\n\n` +
      `Catalogue : https://isiimpact.com/formations`
    );
  }

  if (kw.includes("ebook") || kw.includes("e-book") || kw.includes("livre") || kw.includes("guide")) {
    const list = KNOWLEDGE.ebooks.map(e => `• ${e.titre} — ${e.prix}`).join("\n");
    return (
      `📖 *Nos E-books*\n\n` +
      `${list}\n\n` +
      `(Bientôt disponibles)\n` +
      `Boutique : https://isiimpact.com/shop`
    );
  }

  if (kw.includes("webinaire") || kw.includes("webinar")) {
    return (
      `🎓 *Webinaires ISI Impact*\n\n` +
      `${KNOWLEDGE.webinaires.description}\n\n` +
      `👉 https://isiimpact.com/webinaire`
    );
  }

  if (kw.includes("prix") || kw.includes("tarif") || kw.includes("cout")) {
    return (
      `💬 Pour connaître les tarifs adaptés à votre situation, je vous invite à prendre un rendez-vous gratuit de découverte avec Jean-Noël Géhy :\n\n` +
      `👉 https://isiimpact.com/rendez-vous`
    );
  }

  if (kw.includes("contact") || kw.includes("telephone") || kw.includes("email")) {
    return (
      `📞 *Contact ISI Impact*\n\n` +
      `📱 WhatsApp / Tél : ${KNOWLEDGE.cabinet.telephone}\n` +
      `✉️ ${KNOWLEDGE.cabinet.email}\n` +
      `🌍 ${KNOWLEDGE.cabinet.localisation}\n` +
      `🌐 https://isiimpact.com/contact`
    );
  }

  return null;
}

// ─── Questions types pour tester l'assistant ─────────────────────────────────
export const TEST_QUESTIONS: TestQuestion[] = [
  { question: "Quels sont vos services ?", expect: "coaching" },
  { question: "Combien coûte un coaching ?", expect: "tarif" },
  { question: "Quelles formations proposez-vous ?", expect: "formation" },
  { question: "Les formations sont-elles certifiantes ?", expect: "certifiante" },
  { question: "Combien de temps dure une formation ?", expect: "jours" },
  { question: "Faites-vous des formations sur mesure pour entreprises ?", expect: "sur mesure" },
  { question: "Comment prendre rendez-vous ?", expect: "rendez-vous" },
  { question: "Le premier rendez-vous est-il gratuit ?", expect: "gratuit" },
  { question: "Quels e-books avez-vous ?", expect: "e-book" },
  { question: "Comment acheter un e-book depuis Haïti ?", expect: "WhatsApp" },
  { question: "Avez-vous des webinaires gratuits ?", expect: "webinaire" },
  { question: "Qui est Jean-Noël Géhy ?", expect: "12" },
  { question: "Où êtes-vous situés ?", expect: "Milan" },
  { question: "Quels sont vos horaires ?", expect: "08h00" },
  { question: "Parlez-vous français ?", expect: "français" },
  { question: "Comment vous contacter ?", expect: "+393755587919" },
  { question: "Accompagnez-vous les entreprises ?", expect: "organisationnel" },
  { question: "Proposez-vous un coaching exécutif ?", expect: "coaching" },
  { question: "Puis-je vous suivre depuis l'étranger ?", expect: "diaspora" },
  { question: "Avez-vous un guide gratuit ?", expect: "guide" },
];

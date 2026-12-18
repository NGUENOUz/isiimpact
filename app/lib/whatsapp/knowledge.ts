// app/lib/whatsapp/knowledge.ts
// Base de connaissances structurée — extraite des vraies pages ISI Impact

export const KNOWLEDGE = {
  cabinet: {
    nom: "ISI Impact",
    fondateur: "Jean-Noël Géhy",
    expertise: "Expert en Leadership & Management",
    experience: "12 ans comme Directeur d'un programme socio-éducatif en Haïti",
    mission: "Accompagnement personnalisé en coaching individuel, formation de groupe et ressources pratiques pour transformer les hésitations en réussites concrètes.",
    telephone: "+393755587919",
    localisation: "Milan, Italie (accompagnement en ligne disponible)",
    langue: "Français",
  },
  services: [
    {
      titre: "Coaching individuel",
      description: "Accompagnement confidentiel et sur mesure pour surmonter le doute, débloquer la prise de décision et libérer votre potentiel.",
      lien: "/rendez-vous",
    },
    {
      titre: "Formation en groupe",
      description: "Sessions pratiques pour développer des procédures claires, renforcer le travail d'équipe et booster les compétences.",
      lien: "/formations",
    },
    {
      titre: "Leadership & Management",
      description: "Développer une posture de leader inspirant, capable de fixer le cap et de motiver les équipes vers des objectifs ambitieux.",
      lien: "/rendez-vous",
    },
    {
      titre: "Développement personnel",
      description: "Vaincre la peur, éliminer les croyances limitantes et installer le bon mindset pour concrétiser vos projets.",
      lien: "/rendez-vous",
    },
    {
      titre: "Conseil en procédures & structuration",
      description: "Mettre en place des mécanismes organisationnels clairs pour fluidifier les opérations et sécuriser les décisions.",
      lien: "/rendez-vous",
    },
    {
      titre: "E-books & Ressources",
      description: "Guides pratiques téléchargeables pour se former en autonomie. Disponibles sur la boutique en ligne.",
      lien: "/shop",
    },
  ],
  ebooks: [
    { titre: "Leadership Impactant", prix: "18 EUR", disponible: false },
    { titre: "Stratégie Gagnante", prix: "18 EUR", disponible: false },
    { titre: "L'Innovation au Service de la Croissance", prix: "18 EUR", disponible: false },
    { titre: "Réussir sa Transformation Digitale", prix: "18 EUR", disponible: false },
  ],
  rdv: {
    description: "Prise de rendez-vous en ligne disponible 24h/24 sur le site.",
    lien: "/rendez-vous",
    fuseau: "Europe/Rome",
  },
  webinaires: {
    description: "Webinaires en ligne sur des thématiques de leadership, management et développement personnel.",
    lien: "/webinaire",
  },
};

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
    `• 📖 Nos e-books\n` +
    `• 🎓 Nos formations & webinaires\n\n` +
    `Tapez votre question ou choisissez une option.`
  );
}

export function buildServiceResponse(keyword: string): string | null {
  const kw = keyword.toLowerCase();

  if (kw.includes("rdv") || kw.includes("rendez") || kw.includes("réserver") || kw.includes("reserver")) {
    return (
      `📅 *Prise de rendez-vous*\n\n` +
      `Vous pouvez réserver votre créneau directement en ligne :\n` +
      `👉 https://isiimpact.com/rendez-vous\n\n` +
      `Les séances se déroulent en ligne (fuseau Europe/Rome).\n` +
      `Un e-mail de confirmation vous sera envoyé automatiquement.`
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
      `👥 *Formation en groupe*\n\n` +
      `${KNOWLEDGE.services[1].description}\n\n` +
      `Découvrez le catalogue : https://isiimpact.com/formations`
    );
  }

  if (kw.includes("ebook") || kw.includes("e-book") || kw.includes("livre") || kw.includes("guide")) {
    const list = KNOWLEDGE.ebooks.map(e => `• ${e.titre} — ${e.prix}`).join("\n");
    return (
      `📖 *Nos E-books*\n\n` +
      `${list}\n\n` +
      `(Disponibles prochainement)\n` +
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

  if (kw.includes("prix") || kw.includes("tarif") || kw.includes("coût") || kw.includes("cout")) {
    return (
      `💬 Pour connaître les tarifs adaptés à votre situation, je vous invite à prendre un rendez-vous gratuit de découverte avec Jean-Noël Géhy :\n\n` +
      `👉 https://isiimpact.com/rendez-vous`
    );
  }

  if (kw.includes("contact") || kw.includes("téléphone") || kw.includes("telephone") || kw.includes("email")) {
    return (
      `📞 *Contact ISI Impact*\n\n` +
      `📱 WhatsApp / Tél : ${KNOWLEDGE.cabinet.telephone}\n` +
      `🌍 ${KNOWLEDGE.cabinet.localisation}\n` +
      `🌐 https://isiimpact.com/contact`
    );
  }

  return null;
}

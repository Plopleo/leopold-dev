import { defaultLocale, hasLocale } from "../i18n";

export { hasLocale, locales } from "../i18n";

const dictionaries = {
  fr: {
    meta: {
      title: "Léopold Pélissier | Développeur Full Stack Senior à Lyon",
      description:
        "Développeur full-stack senior basé à Lyon. Sites web visibles sur Google et dans les IA, refontes, outils sur mesure et automatisation avec l'IA pour TPE et PME.",
      keywords:
        "Développeur freelance, Développeur Full Stack, Création site web, Refonte site, SEO, GEO, Automatisation IA, Intelligence artificielle, TPE, PME, Lyon",
    },
    role: "Développeur full-stack senior",
    location: "Lyon, France",
    services: {
      badge: "Disponible pour des missions",
      title: "Je construis ce dont votre entreprise a besoin",
      intro:
        "Développeur full-stack senior, j'accompagne les TPE et PME sur des missions courtes ou moyennes. De l'idée à la mise en ligne, vous avez un seul interlocuteur, qui comprend à la fois la technique, l'IA et votre métier.",
      offers: [
        {
          title: "Site vitrine moderne",
          description:
            "Un site rapide et soigné sur mobile, visible sur Google (SEO) comme dans les réponses des IA type ChatGPT (GEO), pour que vos clients vous trouvent et vous contactent.",
        },
        {
          title: "Refonte de site existant",
          description:
            "Votre site a vieilli ? Je le modernise sans perdre votre référencement ni vos contenus.",
        },
        {
          title: "Outils sur mesure",
          description:
            "Réservation en ligne, devis, back-office, connexion entre vos logiciels : je supprime vos tâches répétitives.",
        },
        {
          title: "Applications web et mobile",
          description:
            "Une application pensée pour votre activité, simple à utiliser pour vous comme pour vos clients.",
        },
        {
          title: "Automatisation avec l'IA",
          description:
            "Réponses aux emails et aux avis clients, devis, relances, tri de documents : je mets l'IA au service de vos tâches du quotidien pour vous faire gagner du temps, en gardant la main sur vos données.",
          featured: true,
        },
      ],
      processTitle: "Comment je travaille",
      process: [
        "Un premier contact pour bien comprendre votre besoin",
        "Un devis au forfait, clair et sans surprise",
        "Une livraison rapide, avec des points réguliers",
        "Vous êtes propriétaire de tout : code, nom de domaine, contenus",
      ],
    },
    cta: "Parlons de votre projet",
    legal: "Mentions légales",
    contact: {
      title: "Parlons de votre projet",
      subtitle: "Quelques mots suffisent, je reviens vers vous rapidement.",
      name: "Votre nom",
      contact: "Email ou téléphone",
      contactPlaceholder: "Pour que je puisse vous recontacter",
      message: "Votre besoin",
      messagePlaceholder: "Ex. : un site pour mon entreprise, refaire mon site actuel, automatiser mes devis…",
      submit: "Envoyer",
      sending: "Envoi…",
      successTitle: "Merci, c'est bien reçu !",
      successText: "Je reviens vers vous très rapidement.",
      invalid: "Merci de remplir tous les champs.",
      error: "L'envoi n'a pas fonctionné. Vous pouvez m'écrire directement à leopold.pelissier@gmail.com.",
      close: "Fermer",
      privacy: "Vos informations servent uniquement à vous répondre.",
      legalLink: "En savoir plus",
    },
    projects: {
      title: "Projets personnels",
      metaTitle: "Projets personnels | Léopold Pélissier",
      intro:
        "Des produits que je conçois, développe et fais tourner sur mon temps libre, de l'idée à la mise en ligne. Ce ne sont pas des réalisations clients.",
      link: "Voir mes projets personnels",
      back: "Retour",
      visit: "Voir le site",
      source: "Code source",
      items: {
        mapstolead:
          "Transformez n'importe quelle recherche Google Maps en liste de prospects, avec emails, téléphones et réseaux sociaux.",
        lunapair:
          "Suivi de cycle à deux : une personne suit son cycle, son ou sa partenaire reçoit une alerte et des conseils pour chaque phase.",
        mapcustom: "Des posters de cartes personnalisés pour décorer vos murs.",
        laxlive: "Regardez en direct les pistes d'aéroports internationaux.",
        namethatmovie: "Devinez le film à partir de critiques Letterboxd.",
      },
    },
  },
  en: {
    meta: {
      title: "Léopold Pélissier | Senior Full Stack Developer in Lyon",
      description:
        "Senior full-stack developer based in Lyon. Websites found on Google and AI assistants, redesigns, custom tools and AI automation for small and medium businesses.",
      keywords:
        "Freelance developer, Full Stack Developer, Website creation, Website redesign, SEO, GEO, AI automation, Artificial intelligence, Small business, Lyon, France",
    },
    role: "Senior Full Stack Developer",
    location: "Lyon, France",
    services: {
      badge: "Available for projects",
      title: "I build what your business needs",
      intro:
        "As a senior full-stack developer, I help small and medium businesses on short and medium-term missions. From idea to launch, you work with one person who understands tech, AI and your business.",
      offers: [
        {
          title: "Modern business website",
          description:
            "A fast website that looks great on mobile and gets found on Google (SEO) and in AI assistants like ChatGPT (GEO), so customers find you and get in touch.",
        },
        {
          title: "Website redesign",
          description:
            "Is your website showing its age? I modernize it without losing your search ranking or your content.",
        },
        {
          title: "Custom tools",
          description:
            "Online booking, quotes, back-office, connecting your software: I remove your repetitive tasks.",
        },
        {
          title: "Web and mobile apps",
          description:
            "An app designed around your business, simple to use for you and your customers.",
        },
        {
          title: "AI automation",
          description:
            "Replying to emails and customer reviews, quotes, follow-ups, sorting documents: I put AI to work on your daily tasks to save you time, while you stay in control of your data.",
          featured: true,
        },
      ],
      processTitle: "How I work",
      process: [
        "A first conversation to understand your needs",
        "A fixed-price quote, clear and with no surprises",
        "Fast delivery, with regular check-ins",
        "You own everything: code, domain name, content",
      ],
    },
    cta: "Let's talk about your project",
    legal: "Legal notice",
    contact: {
      title: "Let's talk about your project",
      subtitle: "A few words are enough, I'll get back to you quickly.",
      name: "Your name",
      contact: "Email or phone",
      contactPlaceholder: "So I can get back to you",
      message: "What you need",
      messagePlaceholder: "E.g. a website for my business, redesigning my current site, automating my quotes…",
      submit: "Send",
      sending: "Sending…",
      successTitle: "Thanks, message received!",
      successText: "I'll get back to you very soon.",
      invalid: "Please fill in all the fields.",
      error: "Sending failed. You can email me directly at leopold.pelissier@gmail.com.",
      close: "Close",
      privacy: "Your details are only used to reply to you.",
      legalLink: "Learn more",
    },
    projects: {
      title: "Side projects",
      metaTitle: "Side projects | Léopold Pélissier",
      intro:
        "Products I design, build and run in my spare time, from idea to launch. These are not client projects.",
      link: "See my side projects",
      back: "Back",
      visit: "Visit website",
      source: "Source code",
      items: {
        mapstolead:
          "Turn any Google Maps search into a lead list with emails, phone numbers and social profiles.",
        lunapair:
          "Cycle tracking for couples: one person tracks, their partner gets a heads-up and tips for each phase.",
        mapcustom: "Custom beautiful posters for your walls.",
        laxlive: "Watch live streams from international airports.",
        namethatmovie: "Guess the movie based on Letterboxd reviews.",
      },
    },
  },
};

export function getDictionary(lang) {
  return dictionaries[hasLocale(lang) ? lang : defaultLocale];
}

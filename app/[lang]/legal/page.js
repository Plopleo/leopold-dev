import Link from "next/link";

const PUBLISHER = {
  name: "Léopold Pélissier",
  siren: "850 191 222",
  // TODO: professional address (home or domiciliation), required for an EI
  address: "",
  email: "leopold.pelissier@gmail.com",
};

const HOST = {
  name: "Vercel Inc.",
  address: "440 N Barranca Ave #4133, Covina, CA 91723, USA",
  url: "https://vercel.com",
};

const content = {
  fr: {
    metaTitle: "Mentions légales | Léopold Pélissier",
    back: "Retour",
    title: "Mentions légales",
    sections: [
      {
        title: "Éditeur du site",
        lines: [
          `${PUBLISHER.name}, entrepreneur individuel`,
          `SIREN : ${PUBLISHER.siren}`,
          PUBLISHER.address && `Adresse : ${PUBLISHER.address}`,
          `Email : ${PUBLISHER.email}`,
          `Directeur de la publication : ${PUBLISHER.name}`,
        ],
      },
      {
        title: "Hébergement",
        lines: [HOST.name, HOST.address, HOST.url],
      },
      {
        title: "Données personnelles",
        lines: [
          "Le formulaire de contact recueille votre nom, votre email ou téléphone et votre message, dans le seul but de répondre à votre demande. Ces informations me sont transmises par email via le service Resend et ne sont ni revendues ni cédées.",
          "Elles sont conservées le temps nécessaire au traitement de votre demande, et au plus 3 ans après notre dernier échange.",
          `Vous pouvez demander à tout moment l'accès, la rectification ou la suppression de vos données en écrivant à ${PUBLISHER.email}. Vous pouvez aussi adresser une réclamation à la CNIL (cnil.fr).`,
        ],
      },
      {
        title: "Mesure d'audience",
        lines: [
          "Ce site utilise Vercel Web Analytics, qui mesure la fréquentation de façon agrégée, sans cookie.",
        ],
      },
    ],
  },
  en: {
    metaTitle: "Legal notice | Léopold Pélissier",
    back: "Back",
    title: "Legal notice",
    sections: [
      {
        title: "Publisher",
        lines: [
          `${PUBLISHER.name}, sole proprietor (entrepreneur individuel)`,
          `SIREN: ${PUBLISHER.siren}`,
          PUBLISHER.address && `Address: ${PUBLISHER.address}`,
          `Email: ${PUBLISHER.email}`,
          `Publication director: ${PUBLISHER.name}`,
        ],
      },
      {
        title: "Hosting",
        lines: [HOST.name, HOST.address, HOST.url],
      },
      {
        title: "Personal data",
        lines: [
          "The contact form collects your name, email or phone and message, only to reply to your request. This information is sent to me by email through Resend and is never sold or shared.",
          "It is kept as long as needed to handle your request, and at most 3 years after our last exchange.",
          `You can ask at any time to access, correct or delete your data by writing to ${PUBLISHER.email}. You can also file a complaint with the CNIL (cnil.fr).`,
        ],
      },
      {
        title: "Analytics",
        lines: [
          "This site uses Vercel Web Analytics, which measures traffic in aggregate, without cookies.",
        ],
      },
    ],
  },
};

export async function generateMetadata({ params }) {
  const { lang } = await params;
  const c = content[lang] || content.en;
  return {
    title: c.metaTitle,
    robots: { index: false },
    alternates: { canonical: `/${lang}/legal` },
  };
}

export default async function Legal({ params }) {
  const { lang } = await params;
  const c = content[lang] || content.en;

  return (
    <div className="min-h-screen bg-base-200">
      <div className="container mx-auto max-w-xl p-4 lg:p-8">
        <Link href={`/${lang}`} className="btn btn-ghost btn-sm -ml-3">
          ← {c.back}
        </Link>
        <h1 className="text-3xl font-bold mt-4">{c.title}</h1>

        {c.sections.map((section) => (
          <section key={section.title} className="mt-8">
            <h2 className="text-lg font-semibold">{section.title}</h2>
            <div className="mt-2 space-y-1 text-base-content/80">
              {section.lines.filter(Boolean).map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}

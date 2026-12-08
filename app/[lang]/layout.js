import "../globals.css";
import { Analytics } from "@vercel/analytics/react";
import { notFound } from "next/navigation";
import { getDictionary, hasLocale, locales } from "./dictionaries";

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }) {
  const { lang } = await params;
  const { meta } = getDictionary(lang);

  return {
    metadataBase: new URL("https://leopold.dev"),
    title: meta.title,
    description: meta.description,
    keywords: meta.keywords,
    authors: [{ name: "Léopold Pélissier" }],
    creator: "Léopold Pélissier",
    alternates: {
      canonical: `/${lang}`,
      languages: { fr: "/fr", en: "/en", "x-default": "/en" },
    },
    openGraph: {
      title: meta.title,
      description: meta.description,
      locale: lang === "fr" ? "fr_FR" : "en_US",
      type: "website",
    },
  };
}

export default async function RootLayout({ children, params }) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  return (
    <html lang={lang} data-theme="pastel">
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}

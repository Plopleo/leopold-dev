import Link from "next/link";
import ProjectCard from "../../components/ProjectCard";
import { getDictionary } from "../dictionaries";

const projects = [
  {
    key: "mapstolead",
    title: "Maps to Lead",
    tags: [
      { name: "Next.js", color: "badge-primary" },
      { name: "PostgreSQL", color: "badge-info" },
    ],
    projectUrl: "https://mapstolead.com/",
  },
  {
    key: "lunapair",
    title: "Lunapair",
    tags: [
      { name: "Expo", color: "badge-secondary" },
      { name: "Next.js", color: "badge-primary" },
      { name: "PostgreSQL", color: "badge-info" },
    ],
    projectUrl: "https://lunapair.app/",
  },
  {
    key: "mapcustom",
    title: "Map Custom",
    tags: [
      { name: "Next.js", color: "badge-primary" },
      { name: "MongoDB", color: "badge-warning" },
    ],
    projectUrl: "https://map-custom.com/",
  },
  {
    key: "laxlive",
    title: "LAX live",
    tags: [{ name: "Next.js", color: "badge-primary" }],
    projectUrl: "https://laxlive.leopold.dev/",
    sourceUrl: "https://github.com/Plopleo/laxlive",
  },
  {
    key: "namethatmovie",
    title: "Name that movie",
    tags: [
      { name: "Next.js", color: "badge-primary" },
      { name: "MongoDB", color: "badge-warning" },
    ],
    projectUrl: "https://name-that-movie.leopold.dev/",
    sourceUrl: "https://github.com/Plopleo/name-that-movie",
  },
];

export async function generateMetadata({ params }) {
  const { lang } = await params;
  const t = getDictionary(lang);

  return {
    title: t.projects.metaTitle,
    description: t.projects.intro,
    alternates: {
      canonical: `/${lang}/projects`,
      languages: { fr: "/fr/projects", en: "/en/projects", "x-default": "/en/projects" },
    },
  };
}

export default async function Projects({ params }) {
  const { lang } = await params;
  const t = getDictionary(lang);

  return (
    <div className="min-h-screen bg-base-200">
      <div className="container mx-auto max-w-xl p-4 lg:p-8">
        <Link href={`/${lang}`} className="btn btn-ghost btn-sm -ml-3">
          ← {t.projects.back}
        </Link>

        <h1 className="text-3xl font-bold mt-4">{t.projects.title}</h1>
        <p className="mt-3 text-base-content/80">{t.projects.intro}</p>

        <div className="grid gap-6 mt-8">
          {projects.map(({ key, ...project }) => (
            <ProjectCard
              key={key}
              {...project}
              description={t.projects.items[key]}
              visitLabel={t.projects.visit}
              sourceLabel={t.projects.source}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

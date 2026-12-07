import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/lib/projects";
import FavoriteButton from "./favorite-button";

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  if (slug === "broken") {
    throw new Error("This project page is temporarily unavailable.");
  }

  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    notFound();
  }

  // Demo delay so the project loading screen is visible.
  await new Promise((resolve) => setTimeout(resolve, 2000));

  return (
    <main className="content-page">
      <p className="eyebrow">Project</p>
      <h1>{project.name}</h1>
      <div className="project-card">
        <p>{project.description}</p>
        <FavoriteButton />
      </div>
      <p>
        <Link href="/projects">Back to all projects</Link>
      </p>
    </main>
  );
}

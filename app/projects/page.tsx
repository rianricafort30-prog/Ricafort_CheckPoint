import Link from "next/link";
import { projects } from "@/lib/projects";

export default function ProjectsPage() {
  return (
    <main className="content-page">
      <p className="eyebrow">My Work</p>
      <h1>Projects</h1>
      <p>A few projects I&apos;ve been building and learning from.</p>
      {projects.map((project) => (
        <article className="project-card" key={project.slug}>
          <h2>
            <Link href={`/projects/${project.slug}`}>{project.name}</Link>
          </h2>
          <p>{project.description}</p>
        </article>
      ))}
    </main>
  );
}

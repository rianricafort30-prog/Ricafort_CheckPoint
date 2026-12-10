import { projects } from "@/lib/projects";
import ProjectSearch from "./project-search";

export default function ProjectsPage() {
  return (
    <main className="content-page">
      <p className="eyebrow">My Work</p>
      <h1>Projects</h1>
      <p>A few projects I&apos;ve been building and learning from.</p>
      <ProjectSearch projects={projects} />
    </main>
  );
}

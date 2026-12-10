"use client";

import Link from "next/link";
import { useState } from "react";

type Project = {
  slug: string;
  name: string;
  description: string;
};

export default function ProjectSearch({ projects }: { projects: Project[] }) {
  const [searchText, setSearchText] = useState("");
  const normalizedSearch = searchText.trim().toLowerCase();
  const matches = projects.filter((project) =>
    `${project.name} ${project.description}`
      .toLowerCase()
      .includes(normalizedSearch),
  );

  return (
    <>
      <label className="project-search-label" htmlFor="project-search">
        Search projects
      </label>
      <input
        id="project-search"
        className="project-search"
        type="search"
        value={searchText}
        onChange={(event) => setSearchText(event.target.value)}
        placeholder="Search by name or description"
      />

      {matches.length === 0 ? (
        <p role="status">No projects found.</p>
      ) : (
        matches.map((project) => (
          <article className="project-card" key={project.slug}>
            <h2>
              <Link href={`/projects/${project.slug}`}>{project.name}</Link>
            </h2>
            <p>{project.description}</p>
          </article>
        ))
      )}
    </>
  );
}

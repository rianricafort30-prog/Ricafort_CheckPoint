import type { ReactNode } from "react";

export default function ProjectsLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <>
      <header className="projects-heading">
        <p className="eyebrow">Rian&apos;s Project Space</p>
      </header>
      {children}
    </>
  );
}

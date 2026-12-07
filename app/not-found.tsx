import Link from "next/link";

export default function NotFound() {
  return (
    <main className="content-page">
      <p className="eyebrow">Project not found</p>
      <h1>We couldn&apos;t find that project.</h1>
      <p>
        Projects in this collection may change, and this one may no longer be
        available.
      </p>
      <p>
        <Link href="/">Back to home</Link>
      </p>
    </main>
  );
}

"use client";

export default function ProjectsError({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  const message =
    error instanceof Error ? error.message : "An unexpected error occurred.";

  return (
    <main className="content-page">
      <p className="eyebrow">Project error</p>
      <h1>Something went wrong</h1>
      <p role="alert">{message}</p>
      <button className="button button-primary" onClick={() => retry()}>
        Try again
      </button>
    </main>
  );
}

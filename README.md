# Ricafort CheckPoint

1. The Client Components are [favorite-button.tsx](app/projects/[slug]/favorite-button.tsx), [project-search.tsx](app/projects/project-search.tsx), and [error.tsx](app/projects/error.tsx). They use client-side state or browser event handlers, and the error component needs interactivity for its retry button.

2. The `/projects` page is a Server Component because it only reads the project data and passes it to a small interactive search component. Keeping the page on the server avoids unnecessary browser JavaScript and is not required to include `"use client"`.

3. The server [projects page](app/projects/page.tsx) imports the project data and passes the plain `projects` array to `ProjectSearch` as a prop. The client component filters that data locally as the search text changes.

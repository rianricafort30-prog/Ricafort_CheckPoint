1. Which of your files are Client Components, and why?
A file is a Client Component when it uses the "use client" directive at the top.

In a typical project, the following files are Client Components:

Search component – because it uses React state (useState) to store the search input and update the displayed results as the user types.

Interactive components – because they handle user events such as clicking buttons, submitting forms, or changing input values.

They need to be Client Components because these features require browser-side interactivity.

2. Why is your /projects page not a Client Component?
The /projects page does not need to be a Client Component because its main responsibility is to fetch and display project data.

As a Server Component, it can:

Fetch data directly from the database or API.

Keep sensitive server-side logic away from the browser.

Reduce the amount of JavaScript sent to the client.

Pass the fetched project list to a Client Component as props.

This makes the page more efficient while allowing interactive features to work through separate Client Components.

3. How does the list get from the server page to the search box?
The list is passed from the Server Component to the Client Component using props.

The process works like this:

The /projects page fetches the list of projects on the server.

It passes the list to the Search component through a prop.

The Search component receives the list.

The Search component uses that list to filter projects based on what the user types.

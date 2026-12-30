"use client";

// Replaces the whole page when even the header can't load, so it relies on nothing else.
export default function GlobalError({ retry }: { error: unknown; retry: () => void }) {
  return (
    <html lang="en">
      <body style={{ fontFamily: "system-ui, sans-serif", margin: "15vh auto", maxWidth: "32rem", padding: "0 1.25rem" }}>
        <title>Website unavailable</title>
        <h1>The website is unavailable</h1>
        <p role="alert">Something went wrong on our side. Try again in a moment.</p>
        <button onClick={retry} style={{ font: "inherit", padding: "0.75rem 1.25rem" }}>Try again</button>
      </body>
    </html>
  );
}

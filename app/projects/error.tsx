"use client";

export default function Error({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="container">
      <h1>Something went wrong!</h1>

      <p>Unable to load the project.</p>

      <button className="btn" onClick={() => reset()}>
        Try Again
      </button>
    </main>
  );
}

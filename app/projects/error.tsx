"use client";

export default function Error({
  error,
  retry,
}: {
  error: Error;
  retry: () => void;
}) {
  return (
    <main>
      <h1>Something Went Wrong!</h1>
      <p>{error.message}</p>

      <button onClick={() => retry()}>
        Try Again
      </button>
    </main>
  );
}
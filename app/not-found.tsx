import Link from "next/link";

export default function NotFound() {
  return (
    <main>
      <h1>Project Not Found!</h1>
      <p>Sorry, the project you are looking for does not exist.</p>

      <Link href="/">Back to Home</Link>
    </main>
  );
}
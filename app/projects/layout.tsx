import Link from "next/link";

export default function ProjectsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <header className="navbar">
        <Link href="/" className="logo">
          ROMEL LAMORIN
        </Link>

        <nav>
          <Link href="/">Home</Link>
          <Link href="/about">About</Link>
          <Link href="/projects">Projects</Link>
        </nav>
      </header>

      {children}
    </>
  );
}

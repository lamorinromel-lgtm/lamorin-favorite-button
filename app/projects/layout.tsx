import { ReactNode } from "react";

export default function ProjectsLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <section>
      <h2>ROMEL LAMORIN | MY PROJECTS</h2>
      <hr />
      {children}
    </section>
  );
}
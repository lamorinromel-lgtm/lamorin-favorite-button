import Link from "next/link";
import { projects } from "@/lib/projects";

export default function ProjectsPage() {
  return (
    <main>
      <h1>My Projects</h1>
      <p>Here are some of my projects.</p>

      {projects.map((project) => (
        <div key={project.slug}>
          <h2>
            <Link href={`/projects/${project.slug}`}>
              {project.name}
            </Link>
          </h2>
          <p>{project.description}</p>
        </div>
      ))}
    </main>
  );
}
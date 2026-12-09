import { projects } from "@/lib/projects";
import ProjectsSearch from "./projects-search";

export default function ProjectsPage() {
  return (
    <main>
      <h1>My Projects</h1>

      <p>Explore my projects below.</p>

      <ProjectsSearch projects={projects} />
    </main>
  );
}
"use client";

import { useState } from "react";
import Link from "next/link";

type Project = {
  slug: string;
  name: string;
  description: string;
};

export default function ProjectsSearch({
  projects,
}: {
  projects: Project[];
}) {
  const [search, setSearch] = useState("");

  const filteredProjects = projects.filter((project) =>
    project.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <input
        type="text"
        placeholder="Search projects..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          padding: "10px",
          width: "100%",
          marginBottom: "20px",
          border: "1px solid gray",
          borderRadius: "5px",
        }}
      />

      {filteredProjects.length > 0 ? (
        filteredProjects.map((project) => (
          <div key={project.slug} style={{ marginBottom: "20px" }}>
            <h2>{project.name}</h2>
            <p>{project.description}</p>

            <Link href={`/projects/${project.slug}`}>
              View Project
            </Link>
          </div>
        ))
      ) : (
        <p>No projects found.</p>
      )}
    </div>
  );
}
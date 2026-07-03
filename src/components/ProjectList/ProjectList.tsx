"use client";

import { useState } from "react";

import { EmptyState } from "@/components/EmptyState";
import { ProjectCard } from "@/components/ProjectCard";
import { SearchBar } from "@/components/SearchBar";
import { filterProjects } from "@/lib/projects";
import type { Project } from "@/types/project";

type ProjectListProps = {
  projects: Project[];
};

export function ProjectList({ projects }: ProjectListProps) {
  const [query, setQuery] = useState("");
  const filteredProjects = filterProjects(projects, query);

  return (
    <section className="space-y-6" aria-label="Lista de projetos">
      <SearchBar value={query} onChange={setQuery} />

      <div
        className="flex items-center justify-between gap-4 text-sm text-slate-500"
        role="status"
        aria-live="polite"
        aria-atomic="true"
      >
        <p>
          Exibindo <span className="font-semibold text-slate-800">{filteredProjects.length}</span> de <span className="font-semibold text-slate-800">{projects.length}</span> projetos
        </p>
      </div>

      {filteredProjects.length > 0 ? (
        <div className="space-y-4">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      ) : (
        <EmptyState query={query} />
      )}
    </section>
  );
}

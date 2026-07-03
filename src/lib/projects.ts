import { projects } from "@/data/projects";
import type { Project } from "@/types/project";

export function getProjects(): Project[] {
  return projects;
}

export function filterProjects(projectList: Project[], query: string): Project[] {
  const normalizedQuery = query.trim().toLowerCase();

  if (!normalizedQuery) {
    return projectList;
  }

  return projectList.filter((project) => {
    const searchableText = `${project.name} ${project.description}`.toLowerCase();

    return searchableText.includes(normalizedQuery);
  });
}

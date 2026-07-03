import { describe, expect, it } from "vitest";

import { filterProjects } from "./projects";
import type { Project } from "@/types/project";

const projects: Project[] = [
  {
    id: "oxyclass",
    name: "OxyClass",
    description: "Sistema responsavel pelo gerenciamento dos cursos.",
    repositoryUrl: "https://github.com/example/oxyclass",
  },
  {
    id: "oxydesk",
    name: "OxyDesk",
    description: "Central de chamados internos e suporte operacional.",
    repositoryUrl: "https://github.com/example/oxydesk",
  },
];

describe("filterProjects", () => {
  it("returns all projects when the query is empty", () => {
    expect(filterProjects(projects, "")).toEqual(projects);
  });

  it("filters projects by name ignoring case", () => {
    expect(filterProjects(projects, "class")).toEqual([projects[0]]);
  });

  it("filters projects by description ignoring case", () => {
    expect(filterProjects(projects, "SUPORTE")).toEqual([projects[1]]);
  });

  it("returns an empty array when there are no matches", () => {
    expect(filterProjects(projects, "financeiro")).toEqual([]);
  });
});

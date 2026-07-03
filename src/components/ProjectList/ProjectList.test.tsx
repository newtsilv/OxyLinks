import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { ProjectList } from "./ProjectList";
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

describe("ProjectList", () => {
  it("renders the search field, count text, and all projects by default", () => {
    const markup = renderToStaticMarkup(<ProjectList projects={projects} />);

    expect(markup).toContain("Lista de projetos");
    expect(markup).toContain("Exibindo");
    expect(markup).toContain("2");
    expect(markup).toContain("OxyClass");
    expect(markup).toContain("OxyDesk");
  });
});

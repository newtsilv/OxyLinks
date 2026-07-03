import { act } from "react";
import { createRoot } from "react-dom/client";
import { afterEach, describe, expect, it } from "vitest";

import { ProjectList } from "./ProjectList";
import type { Project } from "@/types/project";

globalThis.IS_REACT_ACT_ENVIRONMENT = true;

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

function renderProjectList() {
  const container = document.createElement("div");
  document.body.appendChild(container);
  const root = createRoot(container);

  act(() => {
    root.render(<ProjectList projects={projects} />);
  });

  return { container, root };
}

function changeSearchInput(container: HTMLElement, value: string) {
  const input = container.querySelector<HTMLInputElement>('input[type="search"]');

  if (!input) {
    throw new Error("Search input not found");
  }

  act(() => {
    const valueSetter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")?.set;

    valueSetter?.call(input, value);
    input.dispatchEvent(new Event("input", { bubbles: true }));
  });
}

afterEach(() => {
  document.body.innerHTML = "";
});

describe("ProjectList", () => {
  it("renders the search field, count text, and all projects by default", () => {
    const { container, root } = renderProjectList();

    expect(container.querySelector('section[aria-label="Lista de projetos"]')).not.toBeNull();
    expect(container.textContent).toContain("Exibindo");
    expect(container.textContent).toContain("2");
    expect(container.textContent).toContain("OxyClass");
    expect(container.textContent).toContain("OxyDesk");

    act(() => root.unmount());
  });

  it("exposes the result count as an accessible live status", () => {
    const { container, root } = renderProjectList();
    const status = container.querySelector('[role="status"]');

    expect(status).not.toBeNull();
    expect(status?.getAttribute("aria-live")).toBe("polite");
    expect(status?.getAttribute("aria-atomic")).toBe("true");

    act(() => root.unmount());
  });

  it("filters projects by search query and updates the count", () => {
    const { container, root } = renderProjectList();

    changeSearchInput(container, "class");

    expect(container.textContent).toContain("OxyClass");
    expect(container.textContent).not.toContain("OxyDesk");
    expect(container.textContent).toContain("Exibindo 1 de 2 projetos");

    act(() => root.unmount());
  });

  it("shows the empty state when the search has no matches", () => {
    const { container, root } = renderProjectList();

    changeSearchInput(container, "financeiro");

    expect(container.textContent).toContain("Nenhum projeto encontrado");
    expect(container.textContent).toContain("Exibindo 0 de 2 projetos");

    act(() => root.unmount());
  });
});

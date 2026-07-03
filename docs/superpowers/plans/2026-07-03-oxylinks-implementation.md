# OxyLinks Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build the initial OxyLinks catalog application with Next.js App Router, TypeScript, Tailwind CSS, mock project data, live search, and a responsive premium vertical project list.

**Architecture:** The app uses Next.js App Router with server components by default. Project data is isolated behind `src/lib/projects.ts`, while only `ProjectList` is a client component because it owns the search state. UI is split into focused reusable components under `src/components`.

**Tech Stack:** Next.js App Router, React, TypeScript, Tailwind CSS, pnpm, ESLint, Vitest for search logic tests.

---

## Documentation Notes

Context7 documentation for `/vercel/next.js` confirms:

- `create-next-app` supports non-interactive flags for TypeScript, Tailwind CSS, ESLint, App Router, `src/` directory, and import alias.
- App Router uses `src/app/page.tsx` and `src/app/layout.tsx` conventions.
- Components that use state must include the `'use client'` directive; server components can pass data to client components through props.

## File Structure

Create and modify these files:

- Create: `package.json`, `pnpm-lock.yaml`, `next.config.ts`, `tsconfig.json`, `eslint.config.mjs`, `postcss.config.mjs`, `src/app/layout.tsx`, `src/app/page.tsx`, `src/app/globals.css` via `create-next-app`.
- Create: `src/types/project.ts` with the public project contract.
- Create: `src/data/projects.ts` with typed mock projects.
- Create: `src/lib/projects.ts` with `getProjects()` and `filterProjects()`.
- Create: `src/lib/projects.test.ts` with unit coverage for filtering.
- Modify: `package.json` to add the `test` script and Vitest dev dependency.
- Create: `src/components/Header/Header.tsx` and `src/components/Header/index.ts`.
- Create: `src/components/SearchBar/SearchBar.tsx` and `src/components/SearchBar/index.ts`.
- Create: `src/components/ProjectList/ProjectList.tsx` and `src/components/ProjectList/index.ts`.
- Create: `src/components/ProjectCard/ProjectCard.tsx` and `src/components/ProjectCard/index.ts`.
- Create: `src/components/ProjectLogo/ProjectLogo.tsx` and `src/components/ProjectLogo/index.ts`.
- Create: `src/components/EmptyLogo/EmptyLogo.tsx` and `src/components/EmptyLogo/index.ts`.
- Create: `src/components/LinkButton/LinkButton.tsx` and `src/components/LinkButton/index.ts`.
- Create: `src/components/EmptyState/EmptyState.tsx` and `src/components/EmptyState/index.ts`.
- Modify: `src/app/page.tsx` to compose header and project list.
- Modify: `src/app/layout.tsx` for metadata and font setup.
- Modify: `src/app/globals.css` for base visual identity.
- Modify: `README.md` with project instructions.

---

### Task 1: Scaffold Next.js Project

**Files:**
- Create: initial Next.js project files in repository root

- [ ] **Step 1: Create the Next.js app in a temporary directory**

Run:

```bash
ls /tmp/opencode
pnpm create next-app@latest /tmp/opencode/oxylinks-scaffold --ts --tailwind --eslint --app --src-dir --import-alias "@/*" --disable-git
```

Expected: `create-next-app` creates a Next.js App Router project using TypeScript, Tailwind CSS, ESLint, and `src/` outside the repository. This avoids conflicts because the repository already contains `docs/`.

- [ ] **Step 2: Copy scaffold files into the repository**

Run from the repository root:

```bash
cp -a /tmp/opencode/oxylinks-scaffold/package.json /tmp/opencode/oxylinks-scaffold/pnpm-lock.yaml /tmp/opencode/oxylinks-scaffold/next.config.ts /tmp/opencode/oxylinks-scaffold/tsconfig.json /tmp/opencode/oxylinks-scaffold/eslint.config.mjs /tmp/opencode/oxylinks-scaffold/postcss.config.mjs /tmp/opencode/oxylinks-scaffold/.gitignore /tmp/opencode/oxylinks-scaffold/README.md .
cp -a /tmp/opencode/oxylinks-scaffold/src /tmp/opencode/oxylinks-scaffold/public .
```

Expected: app files are copied into the repository without replacing the existing `.git/` directory or `docs/` directory.

- [ ] **Step 3: Install dependencies**

Run:

```bash
pnpm install
```

Expected: dependencies install successfully and `pnpm-lock.yaml` exists.

- [ ] **Step 4: Run baseline checks**

Run:

```bash
pnpm lint
```

Expected: lint passes for the scaffold.

Run:

```bash
pnpm build
```

Expected: production build completes successfully.

- [ ] **Step 5: Commit scaffold**

Run:

```bash
git status --short
git add package.json pnpm-lock.yaml next.config.ts tsconfig.json eslint.config.mjs postcss.config.mjs src public README.md .gitignore
git commit -m "chore: criar projeto next com pnpm"
```

Expected: a commit containing only the scaffold is created.

---

### Task 2: Add Project Types, Mock Data, and Filtering Tests

**Files:**
- Create: `src/types/project.ts`
- Create: `src/data/projects.ts`
- Create: `src/lib/projects.ts`
- Create: `src/lib/projects.test.ts`
- Modify: `package.json`

- [ ] **Step 1: Install Vitest**

Run:

```bash
pnpm add -D vitest
```

Expected: `vitest` is added to `devDependencies`.

- [ ] **Step 2: Add test script to `package.json`**

Modify `package.json` so `scripts` includes:

```json
{
  "scripts": {
    "dev": "next dev --turbopack",
    "build": "next build",
    "start": "next start",
    "lint": "eslint",
    "test": "vitest run"
  }
}
```

Preserve the existing `dependencies` and `devDependencies` generated by Next.js.

- [ ] **Step 3: Create the project type**

Create `src/types/project.ts`:

```ts
export type Project = {
  id: string;
  name: string;
  description: string;
  logo?: string;
  repositoryUrl: string;
  productionUrl?: string;
  omegaUrl?: string;
  melpomeneUrl?: string;
};
```

- [ ] **Step 4: Write filtering tests first**

Create `src/lib/projects.test.ts`:

```ts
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
```

- [ ] **Step 5: Run test to verify it fails**

Run:

```bash
pnpm test
```

Expected: FAIL because `src/lib/projects.ts` does not exist or `filterProjects` is not exported.

- [ ] **Step 6: Create mock data**

Create `src/data/projects.ts`:

```ts
import type { Project } from "@/types/project";

export const projects: Project[] = [
  {
    id: "oxyclass",
    name: "OxyClass",
    description:
      "Sistema responsavel pelo gerenciamento dos cursos, turmas, conteudos academicos e acompanhamento dos alunos.",
    repositoryUrl: "https://github.com/equipe/oxyclass",
    productionUrl: "https://oxyclass.example.com",
    omegaUrl: "https://omega.oxyclass.example.com",
    melpomeneUrl: "https://melpomene.oxyclass.example.com",
  },
  {
    id: "oxydesk",
    name: "OxyDesk",
    description:
      "Central de atendimento para chamados internos, triagem de demandas e acompanhamento de suporte operacional.",
    repositoryUrl: "https://github.com/equipe/oxydesk",
    productionUrl: "https://oxydesk.example.com",
    omegaUrl: "https://omega.oxydesk.example.com",
  },
  {
    id: "oxypulse",
    name: "OxyPulse",
    description:
      "Painel de indicadores para monitoramento de metricas, saude dos servicos e sinais importantes da operacao.",
    repositoryUrl: "https://github.com/equipe/oxypulse",
    productionUrl: "https://oxypulse.example.com",
    melpomeneUrl: "https://melpomene.oxypulse.example.com",
  },
  {
    id: "oxyflow",
    name: "OxyFlow",
    description:
      "Ferramenta interna para organizar fluxos de aprovacao, automacoes administrativas e tarefas recorrentes.",
    repositoryUrl: "https://github.com/equipe/oxyflow",
    omegaUrl: "https://omega.oxyflow.example.com",
  },
  {
    id: "oxylab",
    name: "OxyLab",
    description:
      "Ambiente experimental para validar prototipos, integracoes e provas de conceito antes da entrada no roadmap.",
    repositoryUrl: "https://github.com/equipe/oxylab",
  },
];
```

- [ ] **Step 7: Create data access and filter functions**

Create `src/lib/projects.ts`:

```ts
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
```

- [ ] **Step 8: Run tests and checks**

Run:

```bash
pnpm test
```

Expected: all `filterProjects` tests pass.

Run:

```bash
pnpm lint
```

Expected: lint passes.

- [ ] **Step 9: Commit data layer**

Run:

```bash
git status --short
git add package.json pnpm-lock.yaml src/types/project.ts src/data/projects.ts src/lib/projects.ts src/lib/projects.test.ts
git commit -m "feat: adicionar dados mockados de projetos"
```

Expected: a commit containing the typed mock data, data access, filter function, and tests is created.

---

### Task 3: Build Reusable UI Components

**Files:**
- Create: `src/components/EmptyLogo/EmptyLogo.tsx`
- Create: `src/components/EmptyLogo/index.ts`
- Create: `src/components/ProjectLogo/ProjectLogo.tsx`
- Create: `src/components/ProjectLogo/index.ts`
- Create: `src/components/LinkButton/LinkButton.tsx`
- Create: `src/components/LinkButton/index.ts`
- Create: `src/components/ProjectCard/ProjectCard.tsx`
- Create: `src/components/ProjectCard/index.ts`
- Create: `src/components/SearchBar/SearchBar.tsx`
- Create: `src/components/SearchBar/index.ts`
- Create: `src/components/EmptyState/EmptyState.tsx`
- Create: `src/components/EmptyState/index.ts`
- Create: `src/components/Header/Header.tsx`
- Create: `src/components/Header/index.ts`

- [ ] **Step 1: Create `EmptyLogo`**

Create `src/components/EmptyLogo/EmptyLogo.tsx`:

```tsx
type EmptyLogoProps = {
  name: string;
};

export function EmptyLogo({ name }: EmptyLogoProps) {
  const initial = name.trim().charAt(0).toUpperCase() || "O";

  return (
    <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-purple-100 bg-gradient-to-br from-[#6524B2] to-[#A367EA] text-xl font-bold text-white shadow-sm shadow-purple-200/70 sm:h-20 sm:w-20">
      {initial}
    </div>
  );
}
```

Create `src/components/EmptyLogo/index.ts`:

```ts
export { EmptyLogo } from "./EmptyLogo";
```

- [ ] **Step 2: Create `ProjectLogo`**

Create `src/components/ProjectLogo/ProjectLogo.tsx`:

```tsx
import Image from "next/image";

import { EmptyLogo } from "@/components/EmptyLogo";

type ProjectLogoProps = {
  name: string;
  logo?: string;
};

export function ProjectLogo({ name, logo }: ProjectLogoProps) {
  if (!logo) {
    return <EmptyLogo name={name} />;
  }

  return (
    <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm sm:h-20 sm:w-20">
      <Image
        src={logo}
        alt={`Logo do projeto ${name}`}
        width={80}
        height={80}
        className="h-full w-full object-cover"
      />
    </div>
  );
}
```

Create `src/components/ProjectLogo/index.ts`:

```ts
export { ProjectLogo } from "./ProjectLogo";
```

- [ ] **Step 3: Create `LinkButton`**

Create `src/components/LinkButton/LinkButton.tsx`:

```tsx
import type { ReactNode } from "react";

type LinkButtonProps = {
  href: string;
  label: string;
  icon: ReactNode;
  variant?: "primary" | "secondary";
};

export function LinkButton({ href, label, icon, variant = "secondary" }: LinkButtonProps) {
  const variantClass =
    variant === "primary"
      ? "border-transparent bg-gradient-to-r from-[#6524B2] to-[#A367EA] text-white shadow-purple-200/80 hover:shadow-purple-300/80"
      : "border-slate-200 bg-white text-slate-700 shadow-slate-200/70 hover:border-purple-200 hover:text-[#6524B2] hover:shadow-purple-100";

  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border px-4 py-2 text-sm font-semibold shadow-sm transition duration-200 hover:-translate-y-0.5 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-[#A367EA]/35 focus:ring-offset-2 ${variantClass}`}
    >
      <span className="h-4 w-4" aria-hidden="true">
        {icon}
      </span>
      {label}
    </a>
  );
}
```

Create `src/components/LinkButton/index.ts`:

```ts
export { LinkButton } from "./LinkButton";
```

- [ ] **Step 4: Create `ProjectCard`**

Create `src/components/ProjectCard/ProjectCard.tsx`:

```tsx
import { LinkButton } from "@/components/LinkButton";
import { ProjectLogo } from "@/components/ProjectLogo";
import type { Project } from "@/types/project";

type ProjectCardProps = {
  project: Project;
};

const repositoryIcon = (
  <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" xmlns="http://www.w3.org/2000/svg">
    <path d="M7 7.5h10M7 12h10M7 16.5h6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    <path d="M6.5 3.75h11A2.75 2.75 0 0 1 20.25 6.5v11A2.75 2.75 0 0 1 17.5 20.25h-11A2.75 2.75 0 0 1 3.75 17.5v-11A2.75 2.75 0 0 1 6.5 3.75Z" stroke="currentColor" strokeWidth="1.8" />
  </svg>
);

const productionIcon = (
  <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z" stroke="currentColor" strokeWidth="1.8" />
    <path d="M3.75 12h16.5M12 3.75c2.25 2.35 3.38 5.1 3.38 8.25S14.25 17.9 12 20.25C9.75 17.9 8.62 15.15 8.62 12S9.75 6.1 12 3.75Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
  </svg>
);

const environmentIcon = (
  <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 3.75 19.25 8v8L12 20.25 4.75 16V8L12 3.75Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
    <path d="m8.5 10 3.5 2 3.5-2M12 12v4.25" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="group flex flex-col gap-5 rounded-3xl border border-slate-200/80 bg-white/90 p-5 shadow-sm shadow-slate-200/80 backdrop-blur transition duration-200 hover:-translate-y-1 hover:border-purple-200 hover:shadow-xl hover:shadow-purple-100/70 md:flex-row md:items-center md:p-6">
      <ProjectLogo name={project.name} logo={project.logo} />

      <div className="min-w-0 flex-1">
        <h2 className="text-xl font-bold tracking-tight text-slate-950 transition duration-200 group-hover:text-[#6524B2]">
          {project.name}
        </h2>
        <p className="mt-2 line-clamp-3 text-sm leading-6 text-slate-600 md:line-clamp-2">
          {project.description}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 md:w-72 md:shrink-0">
        <LinkButton href={project.repositoryUrl} label="Repositorio" icon={repositoryIcon} variant="primary" />
        {project.productionUrl ? <LinkButton href={project.productionUrl} label="Producao" icon={productionIcon} /> : null}
        {project.omegaUrl ? <LinkButton href={project.omegaUrl} label="Omega" icon={environmentIcon} /> : null}
        {project.melpomeneUrl ? <LinkButton href={project.melpomeneUrl} label="Melpomene" icon={environmentIcon} /> : null}
      </div>
    </article>
  );
}
```

Create `src/components/ProjectCard/index.ts`:

```ts
export { ProjectCard } from "./ProjectCard";
```

- [ ] **Step 5: Create `SearchBar`**

Create `src/components/SearchBar/SearchBar.tsx`:

```tsx
type SearchBarProps = {
  value: string;
  onChange: (value: string) => void;
};

export function SearchBar({ value, onChange }: SearchBarProps) {
  return (
    <label className="group relative block">
      <span className="sr-only">Pesquisar projetos</span>
      <span className="pointer-events-none absolute left-5 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400 transition duration-200 group-focus-within:text-[#6524B2]" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" xmlns="http://www.w3.org/2000/svg">
          <path d="m20 20-4.2-4.2M10.8 18a7.2 7.2 0 1 1 0-14.4 7.2 7.2 0 0 1 0 14.4Z" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
        </svg>
      </span>
      <input
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Buscar por nome ou descricao"
        className="h-14 w-full rounded-2xl border border-slate-200 bg-white/90 pl-14 pr-5 text-base text-slate-900 shadow-sm shadow-slate-200/80 outline-none transition duration-200 placeholder:text-slate-400 focus:border-[#A367EA] focus:ring-4 focus:ring-[#A367EA]/15"
      />
    </label>
  );
}
```

Create `src/components/SearchBar/index.ts`:

```ts
export { SearchBar } from "./SearchBar";
```

- [ ] **Step 6: Create `EmptyState`**

Create `src/components/EmptyState/EmptyState.tsx`:

```tsx
type EmptyStateProps = {
  query: string;
};

export function EmptyState({ query }: EmptyStateProps) {
  return (
    <div className="rounded-3xl border border-dashed border-purple-200 bg-white/75 px-6 py-12 text-center shadow-sm">
      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-purple-50 text-[#6524B2]">
        <svg viewBox="0 0 24 24" fill="none" className="h-7 w-7" xmlns="http://www.w3.org/2000/svg">
          <path d="m20 20-4-4M10.5 18a7.5 7.5 0 1 1 0-15 7.5 7.5 0 0 1 0 15Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M8 10.5h5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      </div>
      <h2 className="mt-5 text-lg font-bold text-slate-950">Nenhum projeto encontrado</h2>
      <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-600">
        Nao encontramos resultados para <span className="font-semibold text-slate-900">{query}</span>. Tente buscar pelo nome do sistema ou por termos da descricao.
      </p>
    </div>
  );
}
```

Create `src/components/EmptyState/index.ts`:

```ts
export { EmptyState } from "./EmptyState";
```

- [ ] **Step 7: Create `Header`**

Create `src/components/Header/Header.tsx`:

```tsx
type HeaderProps = {
  projectCount: number;
};

export function Header({ projectCount }: HeaderProps) {
  return (
    <header className="relative overflow-hidden rounded-[2rem] border border-white/70 bg-white/80 px-6 py-8 shadow-xl shadow-purple-100/50 backdrop-blur md:px-8 md:py-10">
      <div className="absolute -right-12 -top-16 h-40 w-40 rounded-full bg-[#A367EA]/20 blur-3xl" aria-hidden="true" />
      <div className="absolute -bottom-20 left-10 h-44 w-44 rounded-full bg-[#6524B2]/10 blur-3xl" aria-hidden="true" />

      <div className="relative flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#6524B2] to-[#A367EA] text-xl font-black text-white shadow-lg shadow-purple-200">
            O
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[#6524B2]">OxyLinks</p>
            <h1 className="mt-1 text-3xl font-black tracking-tight text-slate-950 md:text-4xl">Catalogo de projetos</h1>
          </div>
        </div>

        <div className="rounded-2xl border border-purple-100 bg-purple-50/70 px-4 py-3 text-sm font-semibold text-[#6524B2]">
          {projectCount} projetos cadastrados
        </div>
      </div>

      <p className="relative mt-6 max-w-2xl text-base leading-7 text-slate-600">
        Centralizador de projetos da equipe para acessar rapidamente repositorios, producao e ambientes internos.
      </p>
    </header>
  );
}
```

Create `src/components/Header/index.ts`:

```ts
export { Header } from "./Header";
```

- [ ] **Step 8: Run checks**

Run:

```bash
pnpm lint
pnpm build
```

Expected: lint and build pass. The components may be unused at this stage, but TypeScript compilation should succeed.

- [ ] **Step 9: Commit reusable components**

Run:

```bash
git status --short
git add src/components
git commit -m "feat: criar componentes base do catalogo"
```

Expected: a commit containing reusable UI components is created.

---

### Task 4: Implement Searchable Project List and Page Composition

**Files:**
- Create: `src/components/ProjectList/ProjectList.tsx`
- Create: `src/components/ProjectList/index.ts`
- Modify: `src/app/page.tsx`
- Modify: `src/app/layout.tsx`

- [ ] **Step 1: Create `ProjectList` as a client component**

Create `src/components/ProjectList/ProjectList.tsx`:

```tsx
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

      <div className="flex items-center justify-between gap-4 text-sm text-slate-500">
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
```

Create `src/components/ProjectList/index.ts`:

```ts
export { ProjectList } from "./ProjectList";
```

- [ ] **Step 2: Compose the home page**

Replace `src/app/page.tsx` with:

```tsx
import { Header } from "@/components/Header";
import { ProjectList } from "@/components/ProjectList";
import { getProjects } from "@/lib/projects";

export default function Home() {
  const projects = getProjects();

  return (
    <main className="min-h-screen px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-8">
        <Header projectCount={projects.length} />
        <ProjectList projects={projects} />
      </div>
    </main>
  );
}
```

- [ ] **Step 3: Update metadata**

Replace `src/app/layout.tsx` with:

```tsx
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";

import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "OxyLinks",
  description: "Centralizador de projetos internos da equipe.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
```

- [ ] **Step 4: Run tests and checks**

Run:

```bash
pnpm test
pnpm lint
pnpm build
```

Expected: tests, lint, and build pass.

- [ ] **Step 5: Commit search and composition**

Run:

```bash
git status --short
git add src/components/ProjectList src/app/page.tsx src/app/layout.tsx
git commit -m "feat: implementar busca de projetos"
```

Expected: a commit containing the searchable catalog page is created.

---

### Task 5: Finalize Visual Identity and Responsiveness

**Files:**
- Modify: `src/app/globals.css`
- Modify: `src/components/ProjectCard/ProjectCard.tsx`
- Modify: `src/components/SearchBar/SearchBar.tsx`
- Modify: `src/components/Header/Header.tsx`

- [ ] **Step 1: Replace global styles**

Replace `src/app/globals.css` with:

```css
@import "tailwindcss";

:root {
  --background: #f8fafc;
  --foreground: #0f172a;
}

* {
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
}

body {
  min-height: 100vh;
  background:
    radial-gradient(circle at top left, rgb(163 103 234 / 18%), transparent 34rem),
    radial-gradient(circle at top right, rgb(101 36 178 / 14%), transparent 30rem),
    linear-gradient(180deg, #ffffff 0%, var(--background) 46%, #eef2ff 100%);
  color: var(--foreground);
  font-family: var(--font-geist-sans), Arial, Helvetica, sans-serif;
}

a {
  color: inherit;
  text-decoration: none;
}

::selection {
  background: rgb(163 103 234 / 28%);
}
```

- [ ] **Step 2: Confirm mobile button behavior in `ProjectCard`**

Ensure the action wrapper in `src/components/ProjectCard/ProjectCard.tsx` is exactly:

```tsx
<div className="grid grid-cols-1 gap-2 sm:grid-cols-2 md:w-72 md:shrink-0">
  <LinkButton href={project.repositoryUrl} label="Repositorio" icon={repositoryIcon} variant="primary" />
  {project.productionUrl ? <LinkButton href={project.productionUrl} label="Producao" icon={productionIcon} /> : null}
  {project.omegaUrl ? <LinkButton href={project.omegaUrl} label="Omega" icon={environmentIcon} /> : null}
  {project.melpomeneUrl ? <LinkButton href={project.melpomeneUrl} label="Melpomene" icon={environmentIcon} /> : null}
</div>
```

Expected: buttons stack at mobile width and use two columns from `sm` upward.

- [ ] **Step 3: Run visual app locally**

Run:

```bash
pnpm dev
```

Expected: local server starts. Open the printed local URL and verify:

- Header, search, and project list are visible.
- Cards are vertical list items, not grid cards.
- Search filters by project name.
- Search filters by project description.
- Empty state appears for a query with no matches.
- Repository links are always visible.
- Optional environment links only appear when present.
- Layout remains readable at desktop, tablet, and mobile widths.

Stop the dev server after manual verification.

- [ ] **Step 4: Run final checks**

Run:

```bash
pnpm test
pnpm lint
pnpm build
```

Expected: tests, lint, and production build pass.

- [ ] **Step 5: Commit visual polish**

Run:

```bash
git status --short
git add src/app/globals.css src/components/ProjectCard/ProjectCard.tsx src/components/SearchBar/SearchBar.tsx src/components/Header/Header.tsx
git commit -m "style: finalizar identidade visual responsiva"
```

Expected: a commit containing final visual and responsive polish is created.

---

### Task 6: Update README

**Files:**
- Modify: `README.md`

- [ ] **Step 1: Replace README content**

Replace `README.md` with:

```md
# OxyLinks

OxyLinks e uma aplicacao web para centralizar projetos internos da equipe em um catalogo moderno, semelhante a um Linktree para sistemas, repositorios e ambientes.

## Tecnologias

- Next.js com App Router
- TypeScript
- Tailwind CSS
- pnpm
- Vitest

## Como executar

Instale as dependencias:

\```bash
pnpm install
\```

Execute em desenvolvimento:

\```bash
pnpm dev
\```

Valide o projeto:

\```bash
pnpm test
pnpm lint
pnpm build
\```

## Estrutura principal

- `src/data/projects.ts`: dados mockados dos projetos.
- `src/lib/projects.ts`: acesso e filtragem dos projetos.
- `src/types/project.ts`: contrato tipado de projeto.
- `src/components`: componentes reutilizaveis da interface.
- `src/app`: rotas, layout e estilos globais do App Router.

## Escopo atual

A versao inicial e apenas de visualizacao. Nao possui backend, banco de dados, autenticacao, CRUD, APIs, LocalStorage ou gerenciamento de usuarios.

## Evolucao futura

A origem dos dados esta isolada em `src/lib/projects.ts`, facilitando a substituicao dos mocks por uma API REST no futuro sem alterar os componentes de interface.
```

- [ ] **Step 2: Run final verification**

Run:

```bash
pnpm test
pnpm lint
pnpm build
```

Expected: tests, lint, and build pass after documentation changes.

- [ ] **Step 3: Commit README**

Run:

```bash
git status --short
git add README.md
git commit -m "docs: atualizar instrucoes do projeto"
```

Expected: README documentation commit is created.

---

## Final Verification

- [ ] Run `git status --short` and confirm there are no unintended uncommitted changes.
- [ ] Run `pnpm test` and confirm all tests pass.
- [ ] Run `pnpm lint` and confirm lint passes.
- [ ] Run `pnpm build` and confirm the production build succeeds.
- [ ] Review recent commits with `git log --oneline -10` and confirm each commit is logical and written in Portuguese using Conventional Commits.

Expected final commit sequence includes:

```text
docs: adicionar especificacao do oxylinks
docs: adicionar plano de implementacao do oxylinks
chore: criar projeto next com pnpm
feat: adicionar dados mockados de projetos
feat: criar componentes base do catalogo
feat: implementar busca de projetos
style: finalizar identidade visual responsiva
docs: atualizar instrucoes do projeto
```

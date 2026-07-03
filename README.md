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

```bash
pnpm install
```

Execute em desenvolvimento:

```bash
pnpm dev
```

Valide o projeto:

```bash
pnpm test
pnpm lint
pnpm build
```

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

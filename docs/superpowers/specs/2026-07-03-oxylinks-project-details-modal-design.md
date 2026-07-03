# OxyLinks - Design do Modal de Detalhes por Projeto

## Contexto

O catalogo inicial do OxyLinks lista projetos internos e seus links principais. Durante a curadoria dos dados reais, surgiu a necessidade de agrupar partes relacionadas de um mesmo sistema, porque muitos produtos possuem frontend, backend e outras aplicacoes internas.

A evolucao aprovada e manter a lista principal focada no produto/sistema e abrir um modal de detalhes ao clicar no card. O modal exibira as aplicacoes vinculadas ao projeto, cada uma com seus proprios links.

## Objetivos

- Agrupar frontend, backend e outras aplicacoes dentro do mesmo projeto.
- Evitar poluir a listagem principal com muitos links.
- Permitir que o usuario encontre rapidamente o sistema e, no detalhe, escolha o ambiente correto.
- Manter os dados mockados e preparados para futura API REST.
- Preservar as alteracoes manuais em andamento no worktree, sem sobrescrever dados reais editados pelo usuario.

## Abordagem Escolhida

A lista principal exibira um card por projeto. Ao clicar no card ou no CTA `Ver detalhes`, a aplicacao abrira um modal com a descricao completa e uma lista de aplicacoes relacionadas.

Cada aplicacao tera tipo flexivel, como `frontend`, `backend`, `worker`, `admin`, `mobile` ou `other`. Essa estrutura atende o caso atual e permite crescer sem remodelar os componentes.

## Modelo de Dados

O tipo `Project` sera atualizado para representar um produto agrupador:

```ts
export type ProjectApplicationType =
  | "frontend"
  | "backend"
  | "worker"
  | "admin"
  | "mobile"
  | "other";

export type ProjectApplication = {
  id: string;
  name: string;
  type: ProjectApplicationType;
  description?: string;
  repositoryUrl: string;
  productionUrl?: string;
  omegaUrl?: string;
  melpomeneUrl?: string;
};

export type Project = {
  id: string;
  name: string;
  description: string;
  logo?: string;
  applications: ProjectApplication[];
};
```

O campo `repositoryUrl` deixa de pertencer diretamente ao projeto e passa a ser obrigatorio em cada aplicacao. Isso evita ambiguidade quando um mesmo projeto possui repositorios separados para frontend e backend.

## Interface

### Lista Principal

Cada card continuara horizontal no desktop e vertical no mobile. O card mostrara:

- Logo ou placeholder.
- Nome do projeto.
- Descricao resumida com ellipsis.
- Badges com os tipos de aplicacoes disponiveis.
- CTA discreto `Ver detalhes`.

O card inteiro sera clicavel, com hover elegante e foco visivel para teclado.

### Modal de Detalhes

O modal exibira:

- Overlay escuro/translucido.
- Painel central responsivo.
- Header com logo, nome do projeto e botao de fechar.
- Descricao completa do projeto.
- Lista vertical de aplicacoes.
- Em cada aplicacao: nome, badge de tipo, descricao opcional e botoes de links.

Os botoes continuarao aparecendo apenas quando a URL existir. O link de repositorio sera sempre visivel para cada aplicacao.

## Comportamento

- Clicar no card abre o modal do projeto.
- Clicar no CTA `Ver detalhes` tambem abre o modal.
- Clicar no overlay fecha o modal.
- Pressionar `Esc` fecha o modal.
- O botao de fechar fecha o modal.
- Links externos abrem em nova aba com `target="_blank"` e `rel="noreferrer"`.
- A busca passa a considerar nome e descricao do projeto, alem de nome, tipo e descricao das aplicacoes.

## Acessibilidade

- O card clicavel deve ser acessivel por teclado.
- O modal usara `role="dialog"`, `aria-modal="true"` e nome acessivel baseado no projeto.
- O foco inicial ira para o botao de fechar ou para o titulo do modal.
- O fechamento por `Esc` sera suportado.
- Links repetidos terao `aria-label` contextual com nome da aplicacao e do projeto.

## Componentes

Novos componentes:

- `ProjectDetailsModal`: controla a estrutura visual e comportamento do modal.
- `ApplicationLinks`: renderiza links de uma aplicacao.
- `ApplicationTypeBadge`: exibe o tipo da aplicacao com label amigavel.

Componentes alterados:

- `ProjectCard`: passa a representar o projeto agrupador e acionar o modal.
- `ProjectList`: passa a controlar `selectedProject` e filtrar tambem por aplicacoes.
- `LinkButton`: pode continuar sendo usado para links externos com labels contextuais.
- `Project` type, mocks e testes de filtro serao atualizados para o novo modelo.

## Testes e Verificacao

Verificacoes esperadas:

- Testes de filtro cobrindo busca por projeto, aplicacao e tipo (`frontend`, `backend`).
- Testes de interacao cobrindo abertura e fechamento do modal.
- Testes garantindo que links opcionais so aparecem quando existem.
- `pnpm test`.
- `pnpm lint`.
- `pnpm build`.

## Fora de Escopo

- Rotas dedicadas para detalhes.
- Persistencia de dados.
- Backend ou API.
- CRUD.
- Autenticacao.
- Upload de logos.

## Observacoes de Implementacao

Como o usuario esta atualizando arquivos manualmente, a implementacao deve ler os arquivos atuais antes de editar, preservar alteracoes manuais e aplicar o novo modelo de dados com o menor diff possivel. Nenhuma alteracao manual deve ser revertida sem autorizacao explicita.

# OxyLinks - Design da Aplicacao

## Contexto

OxyLinks sera uma aplicacao web para centralizar links de projetos internos da equipe. O produto inicial sera apenas de visualizacao, usando dados mockados e uma interface preparada para receber backend futuramente com pouco impacto no frontend.

O repositorio esta vazio e sera iniciado com Next.js usando App Router, TypeScript, Tailwind CSS e pnpm.

## Objetivos

- Exibir um catalogo profissional de sistemas internos em lista vertical.
- Permitir busca em tempo real por nome e descricao.
- Centralizar acessos para repositorio, producao, Omega e Melpomene.
- Manter arquitetura simples, componentizada e pronta para evolucao.
- Evitar backend, banco, APIs, autenticacao, CRUD, localStorage e bibliotecas prontas de UI neste primeiro escopo.

## Abordagem Escolhida

A aplicacao usara App Router com componentes server por padrao e um componente cliente apenas onde houver estado de busca. Os projetos serao carregados por uma funcao simples `getProjects()` em `src/lib/projects.ts`, que inicialmente retorna dados de `src/data/projects.ts`.

Essa abordagem mantem o escopo pequeno e evita uma camada service excessiva, mas cria um ponto unico para substituir os mocks por uma API REST no futuro.

## Arquitetura

Estrutura planejada:

```text
src/
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── EmptyLogo/
│   ├── EmptyState/
│   ├── Header/
│   ├── LinkButton/
│   ├── ProjectCard/
│   ├── ProjectList/
│   ├── ProjectLogo/
│   └── SearchBar/
├── data/
│   └── projects.ts
├── lib/
│   └── projects.ts
└── types/
    └── project.ts
```

Responsabilidades:

- `src/app/page.tsx`: obtem os projetos e renderiza a experiencia principal.
- `src/types/project.ts`: define o contrato de dados do projeto.
- `src/data/projects.ts`: armazena os dados mockados tipados.
- `src/lib/projects.ts`: isola a origem dos dados com `getProjects()`.
- `ProjectList`: controla o termo de busca e a lista filtrada.
- `ProjectCard`: apresenta um projeto em card horizontal responsivo.
- `ProjectLogo` e `EmptyLogo`: tratam logo real e fallback visual.
- `LinkButton`: padroniza links externos com icones e estilos.
- `SearchBar`: campo de busca reutilizavel.
- `EmptyState`: mensagem amigavel quando a busca nao encontra resultados.
- `Header`: identidade do produto, descricao e contador de projetos.

## Modelo de Dados

Cada projeto tera o seguinte formato:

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

Os nomes internos serao em ingles para manter consistencia com TypeScript e convencoes comuns do ecossistema. O texto exibido na interface sera em portugues.

## Interface

A identidade visual usara branco, cinzas e os roxos `#6524B2` e `#A367EA`. Gradientes serao aplicados de forma discreta no logo, detalhes decorativos, foco da busca e botoes de destaque.

Layout principal:

- Fundo claro com detalhes sutis em gradiente.
- Container central com largura confortavel para leitura.
- Header com logo do OxyLinks, nome da aplicacao, descricao e contador.
- Busca abaixo do header com foco visual em roxo.
- Lista vertical de projetos, sem grid de cards.
- Cards horizontais no desktop, reorganizados verticalmente no mobile.

Card de projeto:

- Esquerda: logo real ou placeholder moderno com inicial.
- Centro: nome em destaque e descricao com `line-clamp` entre duas e tres linhas.
- Direita: botoes para Repositorio, Producao, Omega e Melpomene conforme disponibilidade.

Os botoes usarao icones simples implementados no proprio codigo, sem bibliotecas de UI. Todos os links externos abrirao em nova aba com `target="_blank"` e `rel="noreferrer"`.

## Comportamento

- A busca filtrara em tempo real por `name` e `description`.
- A comparacao sera case-insensitive.
- Quando nao houver resultados, `EmptyState` exibira uma mensagem amigavel e orientara o usuario a revisar o termo pesquisado.
- O repositorio sera sempre exibido porque `repositoryUrl` e obrigatorio.
- Links opcionais so aparecerao quando existirem.

## Responsividade

- Desktop: card em tres areas, logo a esquerda, conteudo no centro e acoes a direita.
- Tablet: card preserva leitura com quebras mais flexiveis e acoes reorganizadas se necessario.
- Mobile: card vira uma composicao vertical, botoes ocupam largura confortavel e o espacamento favorece toque.

## Testes e Verificacao

A verificacao inicial sera feita com:

- `pnpm lint` para qualidade estatica.
- `pnpm build` para validar compilacao, tipos e App Router.
- Revisao manual da responsividade em desktop e mobile via navegador quando a aplicacao estiver pronta.

## Versionamento

O desenvolvimento sera incremental com commits em portugues seguindo Conventional Commits. Sequencia esperada:

- `docs: adicionar especificacao do oxylinks`
- `chore: criar projeto next com pnpm`
- `feat: adicionar dados mockados de projetos`
- `feat: criar componentes base do catalogo`
- `feat: implementar busca de projetos`
- `style: finalizar identidade visual responsiva`
- `docs: atualizar instrucoes do projeto`

Cada commit representara uma alteracao logica e sera feito antes de iniciar a proxima etapa relevante.

## Fora de Escopo

- Backend.
- Banco de dados.
- APIs.
- Autenticacao.
- CRUD.
- LocalStorage.
- Gerenciamento de usuarios.
- Upload de logos.
- Bibliotecas prontas de UI.

## Preparacao Para Futuro

A futura integracao com backend devera alterar principalmente `src/lib/projects.ts`, substituindo a leitura dos mocks por uma chamada HTTP. A interface consumira o mesmo contrato `Project`, reduzindo alteracoes em componentes. Funcionalidades futuras como autenticacao, painel administrativo, cadastro, edicao, exclusao e upload de logos poderao ser adicionadas em novas rotas e componentes sem reestruturar o catalogo inicial.

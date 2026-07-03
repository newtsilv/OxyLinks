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

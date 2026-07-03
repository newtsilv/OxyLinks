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
        <LinkButton
          href={project.repositoryUrl}
          label="Repositorio"
          icon={repositoryIcon}
          variant="primary"
          ariaLabel={`Repositorio do projeto ${project.name}`}
        />
        {project.productionUrl ? (
          <LinkButton
            href={project.productionUrl}
            label="Producao"
            icon={productionIcon}
            ariaLabel={`Producao do projeto ${project.name}`}
          />
        ) : null}
        {project.omegaUrl ? (
          <LinkButton
            href={project.omegaUrl}
            label="Omega"
            icon={environmentIcon}
            ariaLabel={`Omega do projeto ${project.name}`}
          />
        ) : null}
        {project.melpomeneUrl ? (
          <LinkButton
            href={project.melpomeneUrl}
            label="Melpomene"
            icon={environmentIcon}
            ariaLabel={`Melpomene do projeto ${project.name}`}
          />
        ) : null}
      </div>
    </article>
  );
}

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

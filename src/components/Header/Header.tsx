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

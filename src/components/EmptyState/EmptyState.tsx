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

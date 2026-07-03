type SearchBarProps = {
  value: string;
  onChange: (value: string) => void;
};

export function SearchBar({ value, onChange }: SearchBarProps) {
  return (
    <label className="group relative block">
      <span className="sr-only">Pesquisar projetos</span>
      <span
        className="pointer-events-none absolute left-5 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400 transition duration-200 group-focus-within:text-[#6524B2]"
        aria-hidden="true"
      >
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

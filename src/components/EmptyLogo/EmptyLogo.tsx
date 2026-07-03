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

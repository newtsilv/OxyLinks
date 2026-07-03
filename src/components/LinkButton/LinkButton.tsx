import type { ReactNode } from "react";

type LinkButtonProps = {
  href: string;
  label: string;
  icon: ReactNode;
  variant?: "primary" | "secondary";
  ariaLabel?: string;
};

export function LinkButton({ href, label, icon, variant = "secondary", ariaLabel }: LinkButtonProps) {
  const variantClass =
    variant === "primary"
      ? "border-transparent bg-gradient-to-r from-[#6524B2] to-[#A367EA] text-white shadow-purple-200/80 hover:shadow-purple-300/80"
      : "border-slate-200 bg-white text-slate-700 shadow-slate-200/70 hover:border-purple-200 hover:text-[#6524B2] hover:shadow-purple-100";

  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={ariaLabel}
      className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border px-4 py-2 text-sm font-semibold shadow-sm transition duration-200 hover:-translate-y-0.5 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-[#A367EA]/35 focus:ring-offset-2 ${variantClass}`}
    >
      <span className="h-4 w-4" aria-hidden="true">
        {icon}
      </span>
      {label}
    </a>
  );
}

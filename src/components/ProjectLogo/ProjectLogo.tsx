import Image from "next/image";

import { EmptyLogo } from "@/components/EmptyLogo";

type ProjectLogoProps = {
  name: string;
  logo?: string;
};

export function ProjectLogo({ name, logo }: ProjectLogoProps) {
  if (!logo || !logo.startsWith("/")) {
    return <EmptyLogo name={name} />;
  }

  return (
    <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm sm:h-20 sm:w-20">
      <Image
        src={logo}
        alt={`Logo do projeto ${name}`}
        width={80}
        height={80}
        className="h-full w-full object-cover"
      />
    </div>
  );
}

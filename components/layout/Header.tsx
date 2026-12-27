import Image from "next/image";
import { Tabs } from "./Tabs";

export function Header({ name }: { name: string }) {
  return (
    <header className="sticky top-0 z-40 border-b border-white/[0.07] bg-surface/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-[928px] flex-wrap items-center justify-between gap-x-8 gap-y-2 px-5 py-3 sm:px-6 sm:py-4">
        <a
          href="#home"
          className="flex min-h-10 items-center gap-3 text-white no-underline focus-ring"
        >
          <Image
            src="/logo.png"
            alt=""
            width={32}
            height={32}
            className="h-7 w-auto object-contain"
            priority
          />
          <span className="text-sm font-medium tracking-tight">{name}</span>
        </a>
        <Tabs />
      </div>
    </header>
  );
}

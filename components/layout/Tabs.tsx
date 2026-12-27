"use client";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

const sections = [
  { id: "home", label: "Home" },
  { id: "publications", label: "Publications" },
  { id: "education", label: "Education" },
  { id: "presentations", label: "Presentations" },
];

export function Tabs() {
  const [active, setActive] = useState("home");
  useEffect(() => {
    let frame = 0;
    const update = () => {
      const offset =
        (document.querySelector("header")?.getBoundingClientRect().height ??
          80) + 32;
      let current = "home";
      for (const section of sections) {
        const element = document.getElementById(section.id);
        if (element && element.getBoundingClientRect().top <= offset)
          current = section.id;
      }
      if (
        window.scrollY > 0 &&
        window.innerHeight + window.scrollY >=
          document.documentElement.scrollHeight - 2
      )
        current = "presentations";
      setActive(current);
      frame = 0;
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    update();
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      cancelAnimationFrame(frame);
    };
  }, []);
  return (
    <nav
      aria-label="Main navigation"
      className="flex w-full items-center justify-between gap-1 sm:w-auto sm:gap-5"
    >
      {sections.map(({ id, label }) => (
        <a
          key={id}
          href={`#${id}`}
          aria-current={active === id ? "location" : undefined}
          className={cn(
            "inline-flex min-h-11 items-center border-b text-xs no-underline transition-colors focus-ring sm:text-sm",
            active === id
              ? "border-amber-200/70 text-amber-100"
              : "border-transparent text-slate-400 hover:text-slate-100",
          )}
        >
          {label}
        </a>
      ))}
    </nav>
  );
}

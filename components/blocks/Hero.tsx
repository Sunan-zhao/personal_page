import Image from "next/image";
import type { SiteConfig } from "@/content/site";

export function Hero({
  name,
  tagline,
  bio,
  links,
  avatar,
}: Pick<SiteConfig, "name" | "tagline" | "bio" | "links" | "avatar">) {
  const contactLinks = [
    { label: "Email", href: links.email },
    { label: "CV", href: links.cv },
    ...(links.scholar
      ? [{ label: "Google Scholar", href: links.scholar }]
      : []),
    { label: "GitHub", href: links.github },
    ...(links.linkedin ? [{ label: "LinkedIn", href: links.linkedin }] : []),
    ...(links.dblp ? [{ label: "DBLP", href: links.dblp }] : []),
  ];
  const taglineWithLinks = tagline
    .replace(
      "MAE",
      '<a href="https://mae.sustech.edu.cn/" target="_blank" rel="noreferrer">MAE</a>',
    )
    .replace(
      "SUSTech",
      '<a href="https://www.sustech.edu.cn/" target="_blank" rel="noreferrer">SUSTech</a>',
    );

  return (
    <div className="grid gap-8 sm:grid-cols-[minmax(0,1fr)_176px] sm:items-center sm:gap-12">
      <div className="min-w-0">
        <h1 className="text-[2.5rem] font-semibold leading-[1.1] tracking-[-0.04em] sm:text-5xl">
          {name}
        </h1>
        <p
          className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg"
          dangerouslySetInnerHTML={{ __html: taglineWithLinks }}
        />
        <p className="mt-5 max-w-[36rem] text-base leading-[1.8] text-slate-300">
          {bio}
        </p>
        <nav
          aria-label="Contact and profiles"
          className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-medium"
        >
          {contactLinks.map(({ label, href }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith("mailto:") ? undefined : "_blank"}
              rel="noreferrer"
              className="inline-flex min-h-10 items-center text-amber-100 decoration-amber-200/30 hover:decoration-amber-200 focus-ring"
            >
              {label}
            </a>
          ))}
        </nav>
      </div>
      {avatar ? (
        <div className="relative row-start-1 h-40 w-40 overflow-hidden rounded-full border border-white/10 sm:col-start-2 sm:h-44 sm:w-44">
          <Image
            src={avatar}
            alt={`${name} portrait`}
            fill
            sizes="(min-width: 640px) 290px, 264px"
            className="scale-[1.65] object-cover object-[50%_16%]"
            priority
          />
        </div>
      ) : null}
    </div>
  );
}

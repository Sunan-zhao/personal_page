"use client";
import Image from "next/image";
import useSWR from "swr";
import {
  publicationEntries,
  type PublicationEntry,
} from "@/content/publications";
import { siteConfig } from "@/content/site";
import { ExternalIcon } from "@/components/icons";

export function Publications() {
  const { data: stars } = useSWR<Record<string, number>>(
    "/api/github-stars",
    async (url: string) => {
      const response = await fetch(url);
      if (!response.ok) throw new Error("Unable to fetch repository stars");
      return (await response.json()).stars ?? {};
    },
    { revalidateOnFocus: false },
  );

  const renderEntry = (pub: PublicationEntry) => (
    <article
      key={pub.id}
      className={
        pub.cover
          ? "rounded-2xl border border-white/[0.07] bg-white/[0.035] p-5 sm:p-6"
          : "border-l-2 border-amber-200/30 pl-5 sm:pl-6"
      }
    >
      <div
        className={
          pub.cover ? "flex flex-col gap-5 sm:flex-row sm:gap-6" : undefined
        }
      >
        {pub.cover ? (
          <div className="relative h-28 w-full shrink-0 overflow-hidden rounded-xl border border-white/10 bg-white/5 sm:h-24 sm:w-36">
            <Image
              src={pub.cover}
              alt={pub.title}
              fill
              className="object-cover"
              sizes="(max-width: 640px) 100vw, 160px"
            />
          </div>
        ) : null}
        <div className="min-w-0 flex-1">
          <p className="text-[13px] leading-relaxed text-slate-400">
            {pub.venue}
            <span className="mx-2 text-slate-500" aria-hidden>
              ·
            </span>
            {pub.year}
          </p>
          <h3 className="mt-2 text-[18px] font-medium leading-[1.5] tracking-[-0.015em] text-slate-100 sm:text-[19px]">
            {pub.title}
          </h3>
          <p className="mt-2 text-sm leading-[1.75] text-slate-300">
            {pub.authors.split(/,\s*/).map((author, index) => (
              <span key={author}>
                {index ? ", " : ""}
                <span
                  className={
                    author.replace(/\*$/, "") === siteConfig.name
                      ? "font-semibold text-slate-100"
                      : undefined
                  }
                >
                  {author}
                </span>
              </span>
            ))}
          </p>
          <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1">
            {pub.links.map((link) => {
              const count = link.repo
                ? stars?.[link.repo.toLowerCase()]
                : undefined;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-10 items-center gap-1.5 text-sm text-amber-100 decoration-amber-200/25 hover:decoration-amber-200 focus-ring"
                >
                  {link.label}
                  <ExternalIcon className="h-3 w-3 opacity-70" />
                  {count !== undefined ? (
                    <span
                      className="ml-1 text-xs font-normal text-slate-400"
                      aria-label={`${count} GitHub stars`}
                    >
                      ★ {count}
                    </span>
                  ) : null}
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </article>
  );
  const papers = publicationEntries.filter((pub) => pub.type !== "P");
  const preprints = publicationEntries.filter((pub) => pub.type === "P");
  return (
    <div className="mt-7">
      <div className="space-y-4">{papers.map(renderEntry)}</div>
      {preprints.length ? (
        <div className="mt-9">
          <h3 className="mb-5 text-sm font-medium text-slate-400">Preprints</h3>
          <div className="space-y-7">{preprints.map(renderEntry)}</div>
        </div>
      ) : null}
      <p className="mt-5 text-xs leading-relaxed text-slate-400">
        * Corresponding author
      </p>
    </div>
  );
}

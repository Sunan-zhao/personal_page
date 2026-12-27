import { siteConfig } from "@/content/site";
import { ShareButton } from "@/components/ui/ShareButton";

export function Footer() {
  const displayDate =
    process.env.NEXT_PUBLIC_BUILD_DATE || siteConfig.lastUpdated;
  return (
    <footer className="mt-12 border-t border-white/[0.08] pb-4 pt-7 sm:mt-16">
      <div className="flex flex-col gap-4 text-xs leading-relaxed text-slate-400 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p>
            © {new Date().getFullYear()} {siteConfig.siteName}
          </p>
          <p className="mt-1">{siteConfig.location.replace(/^\[|\]$/g, "")}</p>
        </div>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          <span>Updated {displayDate}</span>
          {siteConfig.sourceUrl ? (
            <a
              href={siteConfig.sourceUrl}
              target="_blank"
              rel="noreferrer"
              className="text-slate-400 focus-ring"
            >
              Source
            </a>
          ) : null}
          <ShareButton
            title={siteConfig.name}
            text={`${siteConfig.name} — ${siteConfig.tagline}`}
            url={siteConfig.siteUrl}
            label="Share this page"
            className="bg-transparent text-slate-400 hover:border-amber-200/50"
          />
        </div>
      </div>
    </footer>
  );
}

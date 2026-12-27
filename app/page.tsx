import Image from "next/image";
import { siteConfig } from "@/content/site";
import { Hero } from "@/components/blocks/Hero";
import { Publications } from "@/components/blocks/Publications";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Section, SectionHeading } from "@/components/ui/Section";

export default function HomePage() {
  const resume = siteConfig.resume;
  const talks = siteConfig.presentations ?? [];
  const years = Array.from(new Set(talks.map((talk) => talk.year))).sort(
    (a, b) => b - a,
  );
  return (
    <>
      <a
        href="#main"
        className="sr-only z-50 rounded bg-surface p-3 text-amber-100 focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>
      <Header name={siteConfig.name} />
      <main id="main" className="mx-auto max-w-[928px] px-5 pb-8 sm:px-6">
        <Section id="home" className="pb-14 pt-10 sm:pb-16 sm:pt-16">
          <Hero
            name={siteConfig.name}
            tagline={siteConfig.tagline}
            bio={siteConfig.bio}
            links={siteConfig.links}
            avatar={siteConfig.avatar}
          />
        </Section>
        <Section id="publications">
          <SectionHeading title="Publications" />
          <Publications />
        </Section>
        <Section id="education" className="mt-16 sm:mt-20">
          <span id="resume" className="block scroll-mt-36" aria-hidden />
          <SectionHeading title="Education" />
          <div className="mt-3 divide-y divide-white/[0.08]">
            {resume?.education.map((education) => (
              <article
                key={education.school}
                className="grid gap-3 py-6 sm:grid-cols-[148px_minmax(0,1fr)] sm:gap-8 sm:py-7"
              >
                <p className="pt-0.5 text-[13px] leading-7 text-slate-400">
                  {education.period}
                </p>
                <div className="min-w-0">
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="text-base font-medium leading-relaxed text-slate-100">
                      {education.school}
                    </h3>
                    {education.logo ? (
                      <Image
                        src={education.logo}
                        alt=""
                        width={36}
                        height={36}
                        className="h-9 w-9 shrink-0 object-contain opacity-80"
                      />
                    ) : null}
                  </div>
                  <p className="mt-1 text-[15px] leading-relaxed text-slate-300">
                    {education.degree}
                  </p>
                  {education.details ? (
                    <p className="mt-2 text-sm leading-relaxed text-slate-400">
                      {education.details}
                    </p>
                  ) : null}
                  {education.highlights?.map((item) => (
                    <p
                      key={item.label}
                      className="mt-3 text-sm leading-relaxed text-slate-400"
                    >
                      {item.url ? (
                        <a
                          href={item.url}
                          target="_blank"
                          rel="noreferrer"
                          className="text-slate-300 focus-ring"
                        >
                          {item.label}
                        </a>
                      ) : (
                        item.label
                      )}
                    </p>
                  ))}
                </div>
              </article>
            ))}
          </div>
          {resume?.experience?.length ? (
            <div className="mt-8">
              <SectionHeading title="Experience" size="md" />
              {resume.experience.map((experience) => (
                <article
                  key={`${experience.role}-${experience.organization}`}
                  className="border-b border-white/10 py-5"
                >
                  <p className="text-sm text-slate-400">{experience.period}</p>
                  <h3 className="mt-2 text-base">
                    {experience.role} · {experience.organization}
                  </h3>
                  {experience.details ? (
                    <p className="mt-2 text-sm text-slate-300">
                      {experience.details}
                    </p>
                  ) : null}
                  {experience.highlights?.map((item) => (
                    <p key={item.label} className="mt-2 text-sm text-slate-300">
                      {item.url ? (
                        <a href={item.url} target="_blank" rel="noreferrer">
                          {item.label}
                        </a>
                      ) : (
                        item.label
                      )}
                    </p>
                  ))}
                </article>
              ))}
            </div>
          ) : null}
          {resume?.academicService?.length ? (
            <div className="mt-8">
              <SectionHeading title="Academic Service" size="md" />
              <ul className="mt-4 space-y-2 text-sm text-slate-300">
                {resume.academicService.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ) : null}
          {resume?.teaching?.length ? (
            <div className="mt-8">
              <SectionHeading title="Teaching" size="md" />
              {resume.teaching.map((item) => (
                <article
                  key={item.role + item.institution}
                  className="mt-4 text-sm text-slate-300"
                >
                  <h3>
                    {item.role} · {item.institution}
                  </h3>
                  <ul className="mt-2">
                    {item.courses.map((course) => (
                      <li key={course}>{course}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          ) : null}
        </Section>
        <Section id="presentations" className="mt-14 sm:mt-16">
          <SectionHeading title="Presentations" />
          <div className="mt-3 divide-y divide-white/[0.08]">
            {years.map((year) => (
              <div
                key={year}
                className="grid gap-4 py-6 sm:grid-cols-[148px_minmax(0,1fr)] sm:gap-8 sm:py-7"
              >
                <h3 className="text-sm font-medium leading-7 text-amber-100/90">
                  {year}
                </h3>
                <div className="space-y-7">
                  {talks
                    .filter((talk) => talk.year === year)
                    .map((talk) => (
                      <article key={`${talk.title}-${talk.venue}`}>
                        <h4 className="text-base font-medium leading-relaxed text-slate-100">
                          {talk.title}
                        </h4>
                        <p className="mt-2 text-sm leading-relaxed text-slate-400">
                          {talk.venue}
                        </p>
                        <p className="mt-1 text-sm text-slate-400">
                          {talk.location}
                          {talk.note ? ` · ${talk.note}` : ""}
                        </p>
                      </article>
                    ))}
                </div>
              </div>
            ))}
          </div>
        </Section>
        <Footer />
      </main>
    </>
  );
}

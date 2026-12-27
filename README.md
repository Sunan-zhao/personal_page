# Personal Homepage (Next.js)

Sunan Zhao's academic homepage, built with Next.js (App Router) and Tailwind CSS. The page presents a profile, publications, education, and presentations.

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```
2. Run the dev server:
   ```bash
   npm run dev
   ```
3. Open http://localhost:3000 to view the site.

## Editing Content

| Content                                                       | File                                 |
| ------------------------------------------------------------- | ------------------------------------ |
| Profile, contact links, education, presentations, update date | `content/site.ts`                    |
| Publications, authors, covers, DOI/arXiv/GitHub links         | `content/publications.ts`            |
| Page structure and section order                              | `app/page.tsx`                       |
| Publication layout                                            | `components/blocks/Publications.tsx` |
| Profile and portrait crop                                     | `components/blocks/Hero.tsx`         |
| CV                                                            | `public/CV_Sunan_Zhao.pdf`           |

Publications are rendered once from `content/publications.ts`. Journal papers retain their cover images; preprints appear in a separate group. GitHub star counts come from `/api/github-stars` and remain hidden until available.

Space Grotesk is served locally from `public/fonts/space-grotesk-latin.woff2`, with its SIL Open Font License alongside it. Builds do not download fonts from Google.

## Deployment

The production domain [sunanzhao.cfd](https://sunanzhao.cfd) is served by EdgeOne Pages. A separate Vercel deployment also exists. Updates pushed to `main` have been observed going live automatically on the production domain; the exact EdgeOne dashboard settings have not been inspected.

1. Review the scoped diff and run `npm run lint` and `npm run build`.
2. Preview the affected content and desktop/mobile layouts.
3. Commit and push the approved changes to `Sunan-zhao/personal_page` on `main`.
4. Wait for deployment, then confirm the actual changes at `https://sunanzhao.cfd`. A successful Vercel status alone does not verify the production domain.

The development server permits HTTP on localhost. Production middleware continues to redirect HTTP to HTTPS. Never commit credentials; the stars endpoint can optionally use a server-side `GITHUB_TOKEN` environment variable.

## Tech Stack

- Next.js 14 (App Router, TypeScript)
- Tailwind CSS
- ESLint + Prettier
- File-based content, with GitHub's API for repository star counts

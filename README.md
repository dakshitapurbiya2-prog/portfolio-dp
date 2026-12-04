# Dakshita Purbiya — Personal Portfolio

A minimal, editorial developer portfolio built with **React**, **TypeScript**, **Vite**, and **Tailwind CSS**.

## Updating Content

All portfolio data—projects, repository links, LeetCode/HackerRank URLs, coding activity, education grades, leadership timeline, certifications, and optional form endpoint—lives in one file:

- `src/data/portfolio.ts`

### Quick Updates
- **Coding Profiles**: Set `socials.leetcode` and `socials.hackerrank` in `src/data/portfolio.ts`.
- **Project Links**: Add `repoUrl` or `liveUrl` on any project inside `PORTFOLIO_DATA.projects`.
- **Academic Scores**: Update `PORTFOLIO_DATA.education.metrics` each semester.
- **Contact Form Backend (optional)**: Add a Formspree or Web3Forms URL to `PORTFOLIO_DATA.meta.formEndpoint`. When empty, the form opens a prefilled email draft via `mailto:`.

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Deployment

Ready for zero-config deployment on **Vercel** (`vercel.json`) or **Netlify** (`netlify.toml`):
- Build command: `npm run build`
- Output directory: `dist`

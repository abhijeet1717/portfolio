# Portfolio

A personal portfolio site built with React, TypeScript, Tailwind CSS, and Framer Motion.

## Tech stack

- **React** + **TypeScript** (Vite)
- **Tailwind CSS v4**
- **Framer Motion**
- **Vercel** (hosting)

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Customize your content

Edit the files in `src/data/` — no layout changes needed:

| File | What to update |
|------|----------------|
| `src/data/site.ts` | Name, role, tagline, bio, email, location, social links, resume download filename |
| `src/data/skills.ts` | Skill categories and items |
| `src/data/projects.ts` | Project titles, descriptions, tech stack, URLs |
| `src/data/experience.ts` | Jobs, dates, bullet points |
| `public/resume.pdf` | Your resume PDF (preview + download). Must be PDF, not DOCX. |

Also update `index.html` `<title>` and meta description to match your name.

### Resume preview and download

1. Replace [`public/resume.pdf`](public/resume.pdf) with your actual resume (PDF only — the in-browser preview uses an iframe).
2. Optionally change `site.resume.downloadFileName` in [`src/data/site.ts`](src/data/site.ts) so downloads use your preferred filename.

Visitors can preview the resume in a modal (Hero, Navbar, Contact) and download it with one click.

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server |
| `npm run build` | Production build to `dist/` |
| `npm run preview` | Preview production build locally |
| `npm run lint` | Run ESLint |

## Deploy to Vercel

1. Push this repo to GitHub (or GitLab / Bitbucket).
2. Go to [vercel.com/new](https://vercel.com/new) and import the repository.
3. Vercel auto-detects **Vite**. Confirm:
   - **Build command:** `npm run build`
   - **Output directory:** `dist`
4. Deploy. No environment variables are required for this static site.

Alternatively, install the [Vercel CLI](https://vercel.com/docs/cli) and run `vercel` from the project root.

## Project structure

```
src/
├── components/   # Navbar, Section, ProjectCard, Footer, ResumeModal
├── context/      # ResumeProvider for preview modal state
├── sections/     # Hero, About, Skills, Projects, Experience, Contact
├── data/         # Editable content (site, skills, projects, experience)
└── lib/          # Shared Framer Motion variants
public/
└── resume.pdf    # Your resume (served at /resume.pdf)
```

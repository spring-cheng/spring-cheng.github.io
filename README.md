# Spring Cheng portfolio

Next.js (static export) + TypeScript + Tailwind CSS.

## Run locally
    npm install
    npm run dev        # http://localhost:3000

## Edit content
Everything lives in `data/content.ts`. Replace the [bracketed] placeholders,
add the Boats Animator repo link, and put your resume at `public/resume.pdf`.

## Deploy (GitHub Pages)
Push to `main` in the `spring-cheng.github.io` repo. In the repo settings,
set Pages > Source to "GitHub Actions". The workflow in `.github/workflows`
builds and publishes the `out` folder.

# Akash Murumkar — Personal Portfolio

A dark, responsive React + Vite portfolio for job opportunities and freelance enquiries.

## Included
- Responsive homepage, about, skills, professional experience, project case studies, freelance services and contact sections.
- Resume PDF served from `public/akash-murumkar-resume.pdf`.
- Company projects are explicitly labeled as professional contributions.
- Independent projects are kept separate and marked as planned; no employer project is claimed as personal work.

## Run locally
Requires Node.js 18+.

```bash
npm install
npm run dev
```

Create a production build:

```bash
npm run build
npm run preview
```

## Free deployment on Vercel
1. Create a GitHub repository and push this project.
2. Sign in to Vercel and import the repository.
3. Framework preset: Vite. Build command: `npm run build`. Output directory: `dist`.
4. Deploy. Vercel provides a free `*.vercel.app` URL subject to its current plan limits and terms.

## Domain
The requested `akash.dev` domain is not purchased or connected by this project. Check availability and registration price with a domain registrar. After registration, add it in Vercel → Project → Settings → Domains and follow the DNS records shown there. Domain registration is normally paid even when hosting is free.

## Before publishing — please review
- Confirm the LinkedIn URL in `src/main.jsx` is correct.
- Confirm the phone number and email are intended for public display.
- The resume PDF is included as a public download. Replace it if you want a more recent/public version.
- Confirm the employment dates and all project descriptions. This site follows the uploaded resume timeline; it does not claim you currently work at a former employer.
- Publish company project details only to the extent permitted by your former employers and any confidentiality obligations.
- Add independent projects only after you personally build them and can share their source/demo.
- The “4+ years” and “50K+ users” statements are taken from the uploaded resume; keep them only if you can substantiate them in interviews.

## Contact form
The current contact section uses email and phone links (no third-party form backend). This avoids collecting enquiry data through an unconfigured service.

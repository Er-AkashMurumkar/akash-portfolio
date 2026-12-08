# Akash Murumkar — Portfolio

React 19 + Vite 8 portfolio for job search and freelance work. Hosted on Netlify.

## Edit content
All text (experience, projects, skills, publications, services, FAQ) lives in `src/data.js`.
SEO tags and structured data live in `index.html`.

## Run locally
```bash
npm install
npm run dev        # development
npm run build      # production build (prerendered HTML + sitemap + robots.txt)
npm run preview    # preview the production build
```

## How SEO works
- `npm run build` prerenders the full page to static HTML, so Google sees all content without running JavaScript.
- `scripts/prerender.mjs` fills in the site address from Netlify's `URL` variable and writes `sitemap.xml` and `robots.txt`.
  If you add a custom domain, Netlify sets `URL` to it automatically. Use `SITE_URL` to override it.
- `index.html` has a title, description, canonical link, Open Graph/Twitter cards (`public/og-image.jpg`) and JSON-LD
  (`ProfilePage`, `Person`, `ProfessionalService`, `ScholarlyArticle`, `FAQPage`).

## After deploying: get indexed on Google
1. Open [Google Search Console](https://search.google.com/search-console), add your Netlify URL and verify it.
2. Submit `https://<your-site>/sitemap.xml` under **Sitemaps**.
3. Use **URL Inspection → Request indexing** for the homepage.
4. Put the portfolio URL in your LinkedIn **Contact info → Website** and **Featured** section, your GitHub profile and your resume.
   Links from these profiles help Google connect the name "Akash Murumkar" to this site.
5. Optional: a custom domain (for example `akashmurumkar.dev`) usually ranks and looks better than `*.netlify.app`.

## Deploy
`netlify.toml` sets the build command (`npm run build`), publish folder (`dist`), Node 22, caching and security headers.
Push to the GitHub repo connected to Netlify and it deploys automatically.

## Project enquiry form
1. **Main path — Netlify Forms.** The form (`project-enquiry`, optional file up to 8 MB) is saved by Netlify.
   See submissions in **Netlify → your site → Forms → project-enquiry**. To also get them by email:
   **Forms → Form notifications → Add notification → Email notification**. (If the form isn't listed, enable form
   detection and redeploy.) This only works on the deployed site, not on localhost.
2. **Backup — ready-made email.** If Netlify can't be reached, the visitor sees the email already written to you,
   with **Send with Gmail**, **Outlook**, **Mail app** and **Copy email** buttons, and a reminder to attach their file.

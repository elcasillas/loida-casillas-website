# Loida Casillas

Professional website for Loida Casillas, school psychologist and mental health consultant. Built with semantic HTML, responsive CSS, and a small progressively enhanced navigation script. Hosted using Cloudflare Workers Static Assets under the Worker name `loida-casillas-website`.

## Development

Requires Node.js 22 or newer.

```sh
npm ci
npm run dev
```

## Validation

```sh
npm run check
npx playwright install --with-deps chromium
npm test
npx wrangler deploy --dry-run
```

The browser suite covers desktop and mobile navigation, contact links, FAQ disclosures, accessibility checks with axe, privacy, security headers, 404 responses, and use without JavaScript. To run against a deployment, set `SITE_URL` to its origin.

## Deployment

```sh
npx wrangler login
npx wrangler whoami
npm run deploy
```

Authenticate to the Cloudflare account containing the `loida-casillas-website` Worker. Check its existing settings and domain mappings before deployment. Preserve relevant account and routing settings in `wrangler.jsonc`. The intended canonical domain is `loida.casillas.com`. For a Worker Custom Domain, add the following only after verifying the zone and current hostname configuration:

```json
"routes": [{ "pattern": "loida.casillas.com", "custom_domain": true }]
```

The static assets live in `public/`; no build step or backend database is required. For Cloudflare Workers Builds, connect this GitHub repository, use `npm run check` as the build command and `npm run deploy` as the deploy command. Do not commit credentials.

## Content and assets

- Titles and general content direction were supplied by the site owner.
- Limited biographical facts were taken from [Loida’s public LinkedIn profile](https://www.linkedin.com/in/loida-casillas-0082a011/): West Palm Beach, School District of Palm Beach County / Child Find, and education at Nova Southeastern University.
- Do not add degree abbreviations, current certifications, licensure, fees, appointment availability, testimonials, or clinical service claims without confirmation. The public profile lists an older NCSP date range; the website deliberately makes no claim about current certification.
- General service descriptions are introductory content, not a confirmed catalog of clinical services. The FAQ directs visitors to confirm scope and availability with Loida.
- Contact links currently point to the supplied LinkedIn profile. Replace with a verified public contact address when provided; update the privacy text and FAQ at the same time. No messages or health information are collected by this site.
- Forest photograph: [Unsplash image](https://images.unsplash.com/photo-1441974231531-c6227db76b6e), downloaded from `images.unsplash.com/photo-1441974231531-c6227db76b6e`. It is stored locally, so visitors do not request third-party image servers.
- The leaf mark and botanical line artwork were created for this project as SVG.
- No analytics scripts, tracking pixels, cookies, or browser storage are added by the application.

## Existing site review

On December 8, 2026, `https://loida.casillas.com` timed out from the development environment. The separate public WordPress site at `https://loidacasillas.com/` had a logo, nature banner, Home/Sample Page/Resources navigation, and a Home heading with no substantive homepage content. The redesign adds an introduction, areas of support, background, approach, FAQ, contact, privacy, social metadata, sitemap, and a custom 404 page.

# Home4You Realty websites

This repository is a small multi-site monorepo. One Cloudflare Worker serves a site selected by the request hostname. Each brand or project has its own source folder and can be updated without changing the others.

## Repository layout

- `sites.json` — site IDs, source folders, build output folders and hostnames.
- `sites/home4you/` — main Home4You Realty website and its project catalogue.
- `sites/pareena-om/` — Pareena Om project enquiry microsite.
- `src/worker.js` — hostname router; unknown hosts receive a 404.
- `build-site.js` — validates the site manifest and assembles each site under `dist/`.
- `wrangler.jsonc` — Worker and static asset deployment configuration.

## Add another project website

1. Create a folder such as `sites/<project-slug>/` with an `index.html` and that site's own CSS, JavaScript and media.
2. Add a unique site entry to `sites.json`. Set its `source`, `output` and the exact hostname or hostnames it should serve.
3. In Cloudflare, connect each hostname to the `home4you-in` Worker under **Workers & Pages → home4you-in → Domains → Add Domain**. A hostname must belong to a zone in the same Cloudflare account. Cloudflare manages the Worker custom-domain DNS and edge certificate.
4. Build and test the site, then push the change to `main`.

The manifest is used by both the build and Worker router. Keep hostnames unique and make the `hosts` list match the custom domains connected to the Worker. For a different registered domain, add its zone to Cloudflare and connect its hostname to the same Worker.

## Edit website content

- Edit the main brand and Dwarka Expressway project catalogue in `sites/home4you/`.
- Edit Pareena Om content and design in `sites/pareena-om/`.
- Each site has its own canonical URL, search/social metadata, `robots.txt`, and XML sitemap. Keep those files aligned with the hostname in `sites.json` when adding or moving a site.
- Both sites open the home loan EMI calculator in an in-place modal; the matching `home-loan-emi-calculator.html` pages are also available directly. The client-side calculator estimates monthly reducing-balance EMI at a fixed annual rate; it does not include lender fees, rate changes, taxes or prepayments.
- Add only verified project facts, photos that are authorized for publication, and availability that has been checked. The project cards and enquiry pages are not inventory guarantees; verify project documents, regulatory status, prices, terms and availability before advertising or transacting.
- Enquiry forms open WhatsApp and do not store submissions. The configured contact is +91 76785 87078.

## Build and deploy

Use Node.js 22 or later:

```sh
npm ci
npm run build
npm run deploy
```

`npm run build` validates `sites.json` and writes each site to its configured subdirectory in `dist/`. `npm run deploy` deploys the Worker and all site assets. Cloudflare Workers Builds is connected to this repository's `main` branch and uses these build and deploy commands; pushing a change to `main` triggers the production deployment.

Test a local build with `npm run build`. The production hostnames currently configured in the manifest are `home4you.in`, `www.home4you.in` and `pareenaom.home4you.in`.

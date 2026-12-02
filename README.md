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
- The Home4You homepage shows recent M3M videos, the Pareena Om microsite shows recent Pareena Om videos, and `sites/home4you/videos.html` filters the latest channel feed by project. Video cards use the exact thumbnail URL in the YouTube feed without cropping or replacing the cover image. `src/worker.js` exposes the YouTube Atom feed on each configured hostname; the video page also embeds the channel uploads playlist for the complete archive. Feed results are cached briefly, so new uploads appear without editing site content.
- The M3M Capital hero and featured project photo use `sites/home4you/m3m-capital-project.png`; preserve its original aspect ratio when changing its layout.
- Add only verified project facts, photos that are authorized for publication, and availability that has been checked. The project cards and enquiry pages are not inventory guarantees; verify project documents, regulatory status, prices, terms and availability before advertising or transacting.
- Enquiry forms open WhatsApp and do not store submissions. The configured contact is +91 76785 87078.

## Build and deploy

Use Node.js 22 or later:

```sh
npm ci
npm run build
npm run deploy
```

`npm run build` validates `sites.json` and writes each site to its configured subdirectory in `dist/`. `npm run deploy` deploys the Worker and all site assets. To deploy automatically from Git, configure Cloudflare Workers Builds for the `main` branch with these build and deploy commands, then confirm a successful deployment in the Cloudflare dashboard.

The YouTube feed proxy uses the public channel ID `UCVWpviDhxAk54zZ2i5H0DqA`; update it in `src/worker.js` if the channel changes.

Test a local build with `npm run build`. The production hostnames currently configured in the manifest are `home4you.in`, `www.home4you.in` and `pareenaom.home4you.in`.

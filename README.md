# Home4You Realty website

A mobile-friendly static website for Home4You Realty, featuring M3M Capital in Sector 113 and preserving the Gurugram residential and commercial property enquiry catalogue.

## Files
- `index.html` — page structure and content
- `styles.css` — responsive premium styling
- `script.js` — responsive navigation, project filters, search and WhatsApp lead form
- `properties.js` — editable Gurugram project list and property-search categories
- Project artwork — project-named supplied images for M3M Capital, Crown, Antalya Hills, Golf Hills, Golf Estate, and The Arbour; Puri Diplomatic Residences, Diplomatic Greens and Emerald Bay; Central Park Delphine; Krisumi; Sobha City and International City; Experion Windchants; Emaar DigiHomes; and Trump Towers
- `home4you-logo.png` — Home4You Realty logo used by the header and footer
- `home4you-favicon.svg` — Home4You Realty browser-tab icon
- `cards2.jpeg` — original supplied business-card artwork

## Before launch
1. Confirm the WhatsApp number in `index.html` is correct.
2. Add or update project photos only when the image matches that named project and is authorized for publication; unmatched projects use explicitly labeled illustrative photos.
3. Add verified property details only after confirming listing accuracy and permission to advertise.
4. Add business email/address and any regulatory disclosures only when verified.
5. Check every WhatsApp button on desktop and mobile.

This is a static website. It does not include a database, admin dashboard, user accounts, file uploads or a property management system. The enquiry form opens WhatsApp with the lead's details; it does not store submissions. The cards are project/category enquiries, not claims of available inventory. Verify listing facts, regulatory status and availability before publishing or transacting.

## Property data
`properties.js` exports `window.propertyListings`, an array with project identity, developer, sector/market, category, configurations, transaction intents, enquiry copy and an optional local image filename. Add verified fields there and update the category filter options in `index.html` if you introduce a new category. The current project order and sector labels are supplied for enquiry; verify every detail before advertising availability.

## Test locally
Open `index.html` in a browser. Supplied project images load from the repository root; illustrative fallback photos and Google Fonts require an internet connection.

## Cloudflare Workers deploy
The static site build copies the public website files into `dist/`; Wrangler deploys that directory as assets for the `home4you-in` Worker. Use Node.js 22 or later. Run `npm ci`, `npm run build`, then `npm run deploy` from an authenticated environment. Cloudflare Workers Builds is connected to `sujeetksingh/Home4YouRealty` on the `main` branch; the Cloudflare GitHub App is restricted to this repository. Use `npm run build` as the build command and `npm run deploy` as the deploy command from the repository root. Push changes to `main` to build and deploy the site.

## Deploy with Cloudflare Pages (direct upload)
1. Sign in to Cloudflare and open Workers & Pages.
2. Create an application/project and choose the Pages option for uploading static assets (the label may vary in Cloudflare's current interface).
3. Upload the extracted contents of this folder. Ensure `index.html` is at the project root, not inside an extra nested folder.
4. Deploy and test the generated `*.pages.dev` address.
5. In the deployed Pages project, open Custom domains and add `home4you.in`. Follow the on-screen instructions.
6. Add `www.home4you.in` as well, then follow Cloudflare's recommended DNS/domain configuration.
7. At Namecheap, change nameservers only if Cloudflare instructs you to do so, and use the exact nameservers Cloudflare displays. If you use email on this domain, preserve the existing MX and related email records before changing DNS.
8. Wait for domain and HTTPS activation, then test both the root and `www` addresses.

Free hosting is subject to Cloudflare's current plan limits and terms. Domain registration/renewal remains a separate cost.

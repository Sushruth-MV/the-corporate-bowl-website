# The Corporate Bowl — Website

Single-page marketing site for The Corporate Bowl (corporate catering).
Built with **React + TypeScript + Vite + Tailwind CSS v4**.

## Project structure

```
src/
├── components/
│   ├── layout/       Navbar, Footer
│   ├── sections/     Hero, Clients, Story, Services, Gifting, Hygiene, Contact
│   └── ui/           Button, Card, Eyebrow, Icon (small reusable pieces)
├── data/
│   └── content.ts    ALL editable site copy — edit this file only
├── types/
│   └── content.ts    TypeScript shape of the content above
├── assets/images/    Logo and other images
├── App.tsx           Page composition (section order)
└── index.css         Design tokens (colors, fonts) + global styles
```

## Editing content (no code changes needed)

Open `src/data/content.ts`. Every heading, stat, phone number, service
description, etc. lives there. Search for `// TODO:` comments — those
mark placeholder values that need real client details before launch:

- Phone / WhatsApp / email
- Real client names for the trust strip
- FSSAI license number (if the client wants it displayed)
- Social media links

## Editing design (colors/fonts)

Open `src/index.css` and look at the `@theme` block at the top. Colors
and fonts are defined once there and used everywhere via Tailwind
classes like `bg-olive`, `text-clay`, `font-display`.

## Local development

```bash
npm install
npm run dev
```

Opens at http://localhost:5173

## Build for production

```bash
npm run build
```

Outputs static files to `dist/`.

## Deploying to Netlify

**Option A — connect Git repo (recommended, auto-deploys on push):**
1. Push this project to a GitHub repo.
2. In Netlify: "Add new site" → "Import an existing project" → pick the repo.
3. Build command: `npm run build`
4. Publish directory: `dist`
5. Deploy. Every future `git push` auto-redeploys.

**Option B — drag and drop:**
1. Run `npm run build` locally.
2. Drag the `dist/` folder onto https://app.netlify.com/drop

## Contact form

The enquiry form is wired to **Netlify Forms** — submissions land in
your Netlify dashboard automatically, with no backend code.

**How it works:** Netlify scans deployed HTML at build time for a
`data-netlify="true"` form. Since this site renders via React, a
hidden static copy of the same form (matching field names) lives in
`index.html` purely so Netlify's scanner can find it — the real form
users interact with is in `src/components/sections/Contact.tsx`. Don't
remove the hidden copy in `index.html` or the delete the `form-name`
hidden field, or submissions will stop being captured.

It also includes a honeypot field (`company-website`) to filter spam —
real users never see or fill it in, bots often do.

**After first deploying to Netlify:**
1. Go to Site settings → Forms in the Netlify dashboard and confirm
   the "enquiry" form appears (it registers after the first deploy).
2. Set up email notifications: Forms → your form → Settings →
   "Add notification" → Email notification, so enquiries land in the
   client's inbox instead of only the dashboard.
3. Do one real test submission on the live site to confirm it arrives.

If you'd rather use a different destination (a specific email inbox
via Formspree, or a Google Sheet webhook), that's a small change to
`handleSubmit` in `Contact.tsx` — ask and I can wire it up instead.

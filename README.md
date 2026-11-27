# Get Client Access website (Next.js)

Next.js 16 (App Router) in plain JavaScript/JSX with Tailwind CSS 4, hosted on Render (settings in `render.yaml`). Pages are pre-rendered at build time. One server function, `/api/contact`, emails form leads to Rex over SMTP (nodemailer).

This replaces the earlier React + Vite version in `../website`. For launch steps, see [DEPLOY.md](DEPLOY.md).

## Install, run and build

Node.js 20.9 or later.

```sh
npm install
cp .env.example .env.local   # add SMTP details to test the form locally
npm run dev                  # http://localhost:3000
npm run build
npm start                    # serves the production build locally
```

## Contact form

`components/contact-form.jsx` posts JSON to `app/api/contact/route.js`. The route:

- checks name, email and message and caps every field's length
- drops bots silently (hidden honeypot field, or submitted under 3 seconds after page load)
- limits each IP to 5 messages per 10 minutes
- sends the lead to `CONTACT_TO` (default `rex@getclientaccess.com`) with Reply-To set to the visitor

SMTP settings are listed in `.env.example`. The password lives only on the server. If sending fails the visitor sees Rex's phone and email instead. Failures are logged in Render > Logs.

## Site URL and staging

Social previews and the sitemap use `https://getclientaccess.com` (in `data/site.js`). Override with `NEXT_PUBLIC_SITE_URL`. Preview deployments (Render pull request previews, Vercel previews) and any build with `NEXT_PUBLIC_STAGING=1` get `noindex` on every page and a `robots.txt` that blocks crawlers.

## Where to edit

- `data/site.js`: phone, email, services, approach, site URL
- `data/topics.js`: the 15 playbooks and categories
- `app/page.jsx`: home page copy, founder bio, cancellation promise
- `components/challenges.jsx`: the home-page "Fifteen problems" picker
- `app/contact/page.jsx` and `components/contact-form.jsx`: contact page and form
- `app/api/contact/route.js`: form validation and email delivery
- `components/resource-list.jsx`: playbook search and filters
- `app/resources/[slug]/page.jsx`: playbook page layout
- `components/site-chrome.jsx`: header, mobile menu, footer
- `app/layout.jsx`: fonts, default title, description and social tags
- `app/globals.css`: theme colors, typography, animation
- `next.config.mjs`: security headers, caching and redirects from old WordPress URLs
- `public/brand/`: logo
- `public/images/`: photos (`team-planning.webp` in the hero, `handshake.webp` beside "Why Rex doesn't sell a standard course", `sales-meeting.webp` in "How an engagement works")
- `public/og.png`: link preview image

Push to `main` on GitHub and Render redeploys on its own.

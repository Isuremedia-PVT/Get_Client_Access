# Launch runbook: Get Client Access on Render

The site runs as one Node web service on Render. Pages are pre-rendered at build time and the contact form posts to `/api/contact`, which emails each lead to Rex over SMTP. `render.yaml` in the repo holds the service settings.

**What stays the same:** the domain registrar and Microsoft 365 email. Only the website records change. Never touch the MX, autodiscover or existing TXT records for M365.

**Current live site (checked 27 Nov 2026):** WordPress on Bluehost. `www` redirects to the bare domain. MX points to `getclientaccess-com.mail.protection.outlook.com`. SPF is `v=spf1 include:spf.emailkampane.cz ~all`. DMARC is `p=none`.

---

## 1. Backup (30 min)

- [ ] Download the WordPress files and database from Bluehost cPanel. Keep it off the server.
- [ ] Screenshot the full DNS zone for `getclientaccess.com`. This is your rollback.

## 2. SMTP account for sending (30 min)

Pick one mailbox that will send the lead emails. Any provider with SMTP works.

| Provider | SMTP_HOST | SMTP_PORT | Password |
|---|---|---|---|
| Microsoft 365 (Rex's current email) | `smtp.office365.com` | 587 | Mailbox password. An admin must turn on **Authenticated SMTP** for that mailbox (M365 admin > Users > Mail > Manage email apps). Check first that Microsoft still allows password login for SMTP on this tenant. |
| Gmail or Google Workspace | `smtp.gmail.com` | 587 | An **App Password** (needs 2-step verification on). Not the normal password. |
| Brevo, SendGrid, Mailgun, Amazon SES | from the provider | 587 | SMTP key from the provider. Verify the getclientaccess.com domain with them. |

- [ ] Send a test from that mailbox to rex@getclientaccess.com by hand first, so you know it reaches the inbox and not Junk.
- [ ] If the sender is on getclientaccess.com but isn't Microsoft 365, add that provider to the SPF record. Today it is only `v=spf1 include:spf.emailkampane.cz ~all`.

## 3. Render service (30 min)

- [ ] Push this folder to the GitHub repo (it must be the repo root, with `render.yaml` at the top).
- [ ] Render dashboard > **New > Blueprint** > connect GitHub > pick the repo. Render reads `render.yaml`.
- [ ] When asked, fill in `SMTP_HOST`, `SMTP_USER`, `SMTP_PASS` from step 2. `CONTACT_TO` can stay empty (defaults to rex@getclientaccess.com).
- [ ] Keep the **Starter** plan or higher. The free plan sleeps after 15 minutes idle and the next visitor waits close to a minute.
- [ ] Wait for the first deploy to show **Live**. Build is `npm ci && npm run build`, start is `npm start`. Node 22 comes from `.node-version`.

Settings already in `render.yaml`: health check on `/`, auto deploy on every push to `main`, Node 22, telemetry off.

## 4. Test on the onrender.com URL (1 h)

- [ ] Every page loads: `/`, `/resources`, `/contact` and all 15 `/resources/<slug>` pages. Refresh each.
- [ ] `/this-does-not-exist` shows "Page not found" with status 404.
- [ ] `/home-page-new` and `/contact.html` redirect.
- [ ] **Form:** send a real test from `/contact`. It must land in Rex's inbox (check Junk too) and hitting Reply must address the visitor.
- [ ] Form error handling: an empty message or a bad email shows an error.
- [ ] Mobile menu, the 15-problem picker, playbook search and filters work.
- [ ] iPhone Safari, Android Chrome and desktop Chrome, Edge and Firefox.

The onrender.com address is public. Share it only with Rex until launch, and don't link to it anywhere.

**Get Rex's written approval before step 5.**

## 5. Go live (30 min plus DNS wait)

- [ ] Render > the service > **Settings > Custom Domains**: add `getclientaccess.com` and `www.getclientaccess.com`. Render redirects `www` to the bare domain on its own.
- [ ] In the DNS zone (Bluehost or wherever it lives), change only the website records to what Render shows: an `A` record for `@` and a `CNAME` for `www` pointing at the onrender.com host.
- [ ] Remove any `AAAA` record on `@` that points at the old host.
- [ ] Leave MX, SPF, DMARC, autodiscover and every M365 record untouched.
- [ ] Once Render shows both domains as **Verified** with a certificate, open `https://getclientaccess.com`, `https://www.getclientaccess.com` and `http://getclientaccess.com`. All must end on `https://getclientaccess.com`.
- [ ] Send one more form test from the live domain.
- [ ] Email check: send to `rex@getclientaccess.com` from an outside address and have Rex reply. Both must arrive.

**Rollback:** point the `A` and `CNAME` records back to the values in your step 1 screenshot. Keep the Bluehost WordPress site in place for 30 days.

## 6. After launch

- [ ] Google Search Console: verify the domain, submit `https://getclientaccess.com/sitemap.xml`.
- [ ] Render > the service > **Logs**: search for `contact:` to spot any failed sends.
- [ ] Day 7: Search Console > Pages for 404s. Add redirects in `next.config.mjs` if needed.
- [ ] After 30 days with no problems, cancel or clean up the old WordPress hosting.

## Open decisions for Rex

- **Phone number:** the site shows 209-914-5021. The sales scripts list 209-835-2462. Change it in `data/site.js` if needed.
- **Photo of Rex:** none exists. A real photo in the About section would help more than any stock image.

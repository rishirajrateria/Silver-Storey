# Silver Storey CMS — setup

The website now runs on its own content manager at **`/admin`**, backed by your
own Postgres database and Vercel Blob storage. Sanity is no longer used.

---

## 1. Create the database

On Vercel: **Storage → Create → Postgres** (Neon). Connecting it to the project
sets `DATABASE_URL` automatically. Any Postgres works — Neon, Supabase, Railway
or your own server.

Copy the connection strings into `.env.local` for local development:

```bash
DATABASE_URL="postgres://user:pass@host/db?sslmode=require"
```

Create the tables:

```bash
npx prisma migrate dev --name init      # local, creates the migration
npx prisma migrate deploy               # production / CI
```

If your provider gives a _pooled_ connection string (Neon, Supabase pgBouncer),
run migrations against the **direct** one — pooled connections cannot run DDL:

```bash
DATABASE_URL="postgres://…direct…" npx prisma migrate deploy
```

## 2. Create the admin login

```bash
node scripts/hash-password.mjs "a-long-password-you-choose"
```

It prints three values. Put them in `.env.local` **and** in
Vercel → Settings → Environment Variables:

```bash
ADMIN_EMAIL="you@example.com"
ADMIN_PASSWORD_HASH="$2b$12$..."     # never store the plain password
ADMIN_SESSION_SECRET="..."           # random, at least 32 characters
```

The password itself is never stored — only its bcrypt hash. To change it, re-run
the script and replace the hash.

## 3. Enable image uploads

On Vercel: **Storage → Create → Blob**. Connecting it sets
`BLOB_READ_WRITE_TOKEN` automatically.

```bash
BLOB_READ_WRITE_TOKEN="vercel_blob_rw_..."
```

Without this token, uploads are written to `public/uploads` instead — fine for
local development, but **not** on Vercel, where the filesystem is ephemeral and
uploads would disappear on the next deploy.

### About uploaded images

Uploads are resized to a maximum of 2000px on the longest side and converted to
WebP before being stored — the equivalent of the on-the-fly resizing Sanity's
CDN used to do. A 9 MB phone photo lands at roughly 1.4 MB. Images already
smaller than the re-encoded version are stored untouched.

**Upload size limit: 4 MB per file (images and PDFs).** Vercel rejects any
request body over 4.5 MB before the site code runs, and uploads go through
`/api/admin/upload`. The limit applies to the file you pick, before resizing,
so a 6 MB phone photo must be shrunk first (the admin shows a clear message if
you try). For a PDF larger than 4 MB (a heavy lookbook or brochure), host it
somewhere public and paste its `https://` link into the "Or paste a public
link" box under the PDF field, for example a Google Drive or Dropbox file
shared as "anyone with the link". A direct-to-Blob client upload is not built
because it cannot be tested without a live Blob store.

## 4. (Optional) Seed the home page room cards

The home page has a scrolling strip of room cards ("Bedroom — 2.1 L Onwards").
It reads published categories, so it renders nothing until some exist. To
recreate the six the site originally shipped with:

```bash
DATABASE_URL="postgres://…" node scripts/seed-starter-content.mjs
```

They arrive without images — add those in /admin → Categories, which uploads
them to Blob storage. Re-running is safe: a price you have since edited in the
admin panel is left alone unless you pass `--force`.

## 5. (Optional) Import your existing Sanity content

Run once, from a machine that can reach the Sanity API:

```bash
# See what would be imported, without writing anything:
SANITY_PROJECT_ID=kae503a3 SANITY_DATASET=production \
DATABASE_URL="postgres://…" \
node scripts/migrate-from-sanity.mjs --dry-run

# Then, for real — including copying images into Blob storage:
SANITY_PROJECT_ID=kae503a3 SANITY_DATASET=production \
DATABASE_URL="postgres://…" BLOB_READ_WRITE_TOKEN="vercel_blob_rw_…" \
node scripts/migrate-from-sanity.mjs
```

It imports categories, videos, project pages (with all gallery sections and
images), blog posts and the brochure. Portable Text bodies are converted to
Markdown. Re-running is safe — existing rows are matched on slug and updated.

If you skip `BLOB_READ_WRITE_TOKEN`, images keep their Sanity CDN URLs: the site
works, but images are still hosted by Sanity. Supply the token to become fully
independent.

## 6. Sign in

Visit `/admin`. You will be redirected to the login page.

---

## The dashboard

`/admin` opens on an analytics overview covering the last 7, 30 or 90 days:

| Panel                        | What it tells you                                                                                                 |
| ---------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| **KPI row**                  | Visitors, page views, enquiries and enquiry rate, each against the previous period                                |
| **Visitors and page views**  | Daily trend, with a hover readout and a table view                                                                |
| **Top pages**                | Which pages people actually land on — the clearest read on whether the city and service pages are earning traffic |
| **Where visitors come from** | Search engines, direct, other websites, social. Search climbing here is the SEO signal                            |
| **Devices / Countries**      | Mobile share, and NRI demand from the Gulf, UK and US                                                             |
| **Latest enquiries**         | The most recent contact-form submissions                                                                          |
| **Content**                  | The CMS sections, with current counts                                                                             |

### How the analytics work

Tracking is first-party: a small script posts the path and referring hostname
to `/api/track` on your own domain. Specifically:

- **No cookies and no local storage**, so no consent banner is required for it.
- **No personal data is stored.** Unique visitors are counted with
  `sha256(daily salt + IP + user agent)`, truncated. The IP and user agent are
  never written down, and because the salt rotates at midnight UTC the same
  person tomorrow is a different, unlinkable hash.
- **Only the referring hostname** is kept (`google.com`), never the full URL —
  so search queries never land in your database.
- **Bots are filtered** before insert, including Googlebot, GPTBot, ClaudeBot,
  PerplexityBot and monitoring tools, so numbers reflect people.
- **Admin pages are never tracked.**

Set `ANALYTICS_SALT` to a random string if you want the visitor hash salt
independent of `ADMIN_SESSION_SECRET` (it falls back to that otherwise).

### Enquiries

Every contact-form submission is written to the database _before_ the
notification email is sent, so a failed email can no longer lose a lead. Each
enquiry records the page it came from and carries a status you can move through
new → contacted → qualified → won / lost on `/admin/leads`.

## What you can edit

| Section             | Controls                                                                                                                                                                    |
| ------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Categories**      | The room cards on the home page — name, starting price, image, order                                                                                                        |
| **Videos**          | The home page YouTube carousel — paste any YouTube URL                                                                                                                      |
| **Project Pages**   | Gallery pages, with drag-free ordering of sections and images                                                                                                               |
| **Blog**            | Articles in Markdown, with live preview, excerpt, cover image and category                                                                                                  |
| **Brochure**        | The downloadable PDF on the home page                                                                                                                                       |
| **Testimonials**    | Real client reviews; published ones replace the built-in quotes on the home and about pages and feed Review/AggregateRating markup — only add reviews clients actually gave |
| **Lookbooks**       | PDF catalogues at `/lookbooks`; visitors leave name, phone and email to unlock the download (saved as a "lookbook" enquiry)                                                 |
| **Client Projects** | Progress tracker at `/track`. Create a project, share the generated `SS-XXXXXX` code, post updates with site photos; the client logs in with the code + last 4 phone digits |

Project Pages can also be full **case studies**: open "Case study details" on any page to add location, area, budget, duration, the story (Markdown), materials, a before/after photo pair (drag slider on the site) and a client quote. Tag gallery images with a room type to get room filter chips on the page. The reserved slug `3d-visualisation` feeds the `/3d-visualisation` showcase.

Enquiries now come from three places: the contact form, the cost calculator at `/estimate` (which saves the visitor's inputs and ₹ range) and lookbook downloads.

### Reserved project slugs

One slug powers a top-level page rather than `/projects/…`:

- `3d-visualisation` → `/3d-visualisation`

Any other slug becomes `/projects/<slug>` and is added to the site menu
automatically.

The slugs `residential-projects` and `commercial-projects` are **retired**.
Those landing pages were removed in favour of the room galleries, and both URLs
now redirect to `/gallery`. Existing rows with those slugs are left in the CMS
but are not published anywhere; rename the slug to bring one back as a
`/projects/<slug>` case study.

### Blog: CMS posts and built-in guides

The site ships with 15 long-form SEO guides written in code
(`src/lib/blog/articles/`). Posts you write in the admin panel appear alongside
them. If a CMS post uses the same slug as a built-in guide, the CMS post wins —
that is how you override a built-in article.

---

## Environment variables reference

| Variable                                  | Required    | Purpose                                                                                                             |
| ----------------------------------------- | ----------- | ------------------------------------------------------------------------------------------------------------------- |
| `DATABASE_URL`                            | yes         | Postgres connection string. A production build fails if it is missing or the migrations fail                        |
| `DIRECT_DATABASE_URL`                     | no          | Non-pooled connection, used by migrations                                                                           |
| `ADMIN_EMAIL`                             | yes         | The login email                                                                                                     |
| `ADMIN_PASSWORD_HASH`                     | yes         | bcrypt hash from `scripts/hash-password.mjs`                                                                        |
| `ADMIN_SESSION_SECRET`                    | yes         | Random string, 32+ characters, signs session cookies                                                                |
| `BLOB_READ_WRITE_TOKEN`                   | on Vercel   | Vercel Blob storage for uploads                                                                                     |
| `NEXT_PUBLIC_SITE_URL`                    | yes (prod)  | Exact public origin, e.g. `https://www.example.com`. A Vercel production build fails if it is unset                 |
| `REVALIDATE_SECRET`                       | no          | Lets scripts call `/api/revalidate?secret=…`                                                                        |
| `SMTP_USER` / `SMTP_PASS`                 | yes         | Gmail address and a Gmail **app password**. Without them leads are still saved but nobody is emailed (see below)    |
| `CONTACT_TO_EMAIL`                        | recommended | Where enquiry emails go (defaults to care@silverstorey.com)                                                         |
| `NEXT_PUBLIC_SOCIAL_INSTAGRAM` etc.       | recommended | Social profile URLs (`_FACEBOOK`, `_LINKEDIN`, `_YOUTUBE`, `_PINTEREST`). Icons only render for networks with a URL |
| `NEXT_PUBLIC_GOOGLE_BUSINESS_URL`         | recommended | Your Google Business Profile link. Shown on the contact, reviews and Kolkata pages and emitted as `sameAs`          |
| `NEXT_PUBLIC_GSTIN` / `_CIN` / `_UDYAM`   | no          | Statutory identifiers. Shown on the About page and in Organization schema only when set                             |
| `NEXT_PUBLIC_INDEXED_SERVICE_CITY_STATES` | no          | Comma-separated state slugs whose service × city pages are indexable (default `west-bengal`); see below             |
| `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`    | recommended | Search Console verification token (also `_BING_VERIFICATION`, `_YANDEX_VERIFICATION`)                               |

## Search indexing policy

The site generates a page for every service in every tier-1/2 city — about
950 of them — that share most of their text. Google treats that scale of
near-duplicate, location-swapped content as "doorway pages" and the penalty
lands on the whole domain. So those pages stay live and useful, but only the
ones in states where the studio has real presence are submitted for indexing;
the rest are `noindex, follow`. The 159 city pages and 36 state hubs stay
indexed (except state hubs with no city beneath them, and room galleries with
no photographs yet).

Neighbourhood pages (`/interior-designers/west-bengal/kolkata/<area>`) and
West Bengal district pages (`/interior-designers/west-bengal/districts/<slug>`)
follow the same policy. Each carries its own written content (housing, access,
style, FAQs), lives in `src/lib/locations/neighbourhoods/data` or
`src/lib/locations/districts/data`, and is listed in `sitemap/1.xml`,
`llms.txt` and `llms-full.txt` only while its state is in the indexed set; the
tests in `src/__tests__/neighbourhood-pages.test.ts` and
`district-pages.test.ts` fail if an entry is missing, too thin, or reads like
another entry. Never add a place by swapping a name into existing text, and
never add projects or testimonials that are not real.

To index more states as projects are delivered there, set
`NEXT_PUBLIC_INDEXED_SERVICE_CITY_STATES=west-bengal,maharashtra,karnataka`
and redeploy — the pages, sitemaps and robots directives follow it.

## Facts every page relies on

`src/lib/seo/site.ts` is the single source of truth for the business facts
that crawlers and AI assistants extract: founding year, founders, address,
phone, stats, warranty terms, payment schedule, the commitment sentence and
how projects outside West Bengal are handled. Change a fact there and it changes on the
home page, About page, every city page, the schema, `llms.txt` and the
footer at once. Never hardcode a phone number, address or price elsewhere.

## Go-live checklist

1. In Vercel, set for **Production**: `DATABASE_URL`, `ADMIN_EMAIL`,
   `ADMIN_PASSWORD_HASH`, `ADMIN_SESSION_SECRET`, `BLOB_READ_WRITE_TOKEN`,
   `NEXT_PUBLIC_SITE_URL` (the exact origin visitors use, scheme and host,
   no trailing slash), `SMTP_USER`, `SMTP_PASS`, `CONTACT_TO_EMAIL`.
2. The build **fails on purpose** on Vercel production when
   `NEXT_PUBLIC_SITE_URL` or `DATABASE_URL` is missing, or migrations fail, so
   a half-configured site never replaces the last good deployment. Local and
   preview builds still fall back to empty content.
3. Attach the domain in Vercel and make sure it matches `NEXT_PUBLIC_SITE_URL`
   (apex versus `www`). There is deliberately no host redirect in the code.
4. Preview and development deployments (`VERCEL_ENV` other than `production`)
   serve `Disallow: /` in robots.txt and `noindex` on every page. The
   `*.vercel.app` alias of production keeps canonical URLs pointing at
   `NEXT_PUBLIC_SITE_URL`.
5. Submit `https://<your-domain>/sitemap-index.xml` in Search Console.
6. Submit a test enquiry from each form (contact, popup, estimate, lookbook)
   and confirm the email arrives. If SMTP is missing the server log prints
   `WARNING: SMTP_USER / SMTP_PASS are not set` for every lead; the lead is
   still saved under `/admin/leads`.
7. Preview deployments also run `prisma migrate deploy` against whatever
   `DATABASE_URL` they are given. In Vercel, give Preview its own database (or
   leave `DATABASE_URL` unset for Preview) so a branch never migrates the
   production database.

## Security notes

- `/admin` is protected by `src/proxy.ts` (Next.js 16 replaced `middleware.ts`
  with `proxy.ts`) and re-checked in every admin page.
- Sessions are signed JWTs in an `httpOnly`, `sameSite=lax` cookie, valid 8 hours.
- Login is rate limited to 8 attempts per 15 minutes per IP. The counters live
  in each serverless instance's memory, so on Vercel this is a speed bump, not
  a guaranteed global limit; the bcrypt hash and long session secret are what
  protect the account. The same applies to the public form limiter (6 per 10
  minutes per IP) and the page-view throttle on `/api/track`. A shared store
  (Upstash or Vercel KV) would be needed for strict limits.
- `/api/track` accepts at most 4 KB, validates the path, caps referrer length
  and throttles per IP.
- Pages send `X-Frame-Options: SAMEORIGIN`, a restrictive `Permissions-Policy`
  and HSTS. A full Content-Security-Policy is not set yet.
- Blog bodies are parsed to React elements, never injected as HTML, so editor
  content cannot introduce scripts.
- `/admin` is marked `noindex` and excluded from sitemaps.

## Troubleshooting

**"No database connected" on the dashboard** — `DATABASE_URL` is missing or
unreachable. The public site still renders, using its built-in fallback content.

**Uploads vanish after deploying** — `BLOB_READ_WRITE_TOKEN` is not set, so files
went to the ephemeral filesystem. Add a Blob store and re-upload.

**Changes do not appear on the site** — pages are cached for 60 seconds; saving
in the admin panel revalidates affected pages immediately. If something is
stale, `POST /api/revalidate?path=/the/path` while signed in.

# Tekno Sales Corp website

Marketing site and request intake for [teknoinc.com](https://teknoinc.com). Next.js, TypeScript and Tailwind CSS.

## Run it

Needs Node 22.18 or newer.

```sh
npm install
npm run dev        # http://localhost:3000
npm test           # list parsing and file checks
npm run typecheck
npm run lint
```

Without any accounts, form submissions are written to `.data/` on your computer. A production build refuses submissions until storage is set up, so no request is ever confirmed without being saved.

## GitHub Pages (temporary home)

Every push to `main` builds a static copy and publishes it to <https://muthavedaant-maker.github.io/tekno-website/>. The repository needs Settings > Pages > Source set to "GitHub Actions".

GitHub Pages has no server, so the forms check the entries, then prepare an email the visitor sends to the sales address. Nothing is stored and nobody is told a request was received. This copy asks search engines not to list it. To build it yourself, run `npm run build:static`, which writes to `out/`.

## Go live with the full backend

1. **Supabase**: create a project and run `supabase/migrations/0001_intake.sql` in the SQL editor. It creates the RFQ and inventory tables, reference numbers and a private file bucket.
2. **Resend**: verify `teknoinc.com` and create an API key. Hostinger mailboxes keep working.
3. **Vercel**: import this repository and add the variables from `.env.example`.
4. **Optional**: Cloudflare Turnstile for spam, and a webhook (n8n or Zoho) that creates the CRM record.
5. Send one test through each form, then point the domain at Vercel and delete `.github/workflows/pages.yml`.

## Where things are

| To change | Edit |
| --- | --- |
| Phone, email, addresses | `src/lib/site.ts` |
| Categories and brands | `src/data/` |
| Solutions and industries | `src/data/services.ts` |
| Colors and type | `src/app/globals.css` |
| Policies | `src/app/{privacy,terms,returns}/page.tsx` |

The site names categories, general product types and brands, never specific models or specifications. A new entry in `categories.ts` or `brands.ts` gets its own page and sitemap entry.

## How a submission works

The server validates the fields and files (type, size and content), saves files and record, then returns the reference such as `TKN-RFQ-000124`. Email and the CRM webhook run after that, so a mail problem never loses a request. Each submission has a key, so a double click or retry returns the same reference. Attachments can total 4 MB because Vercel limits request size.

## Pictures and logos

Hardware pictures are 3D illustrations made for this site, not photographs. To swap in real photos, replace the files in `public/img`. The scenes are in `tools/renders` and run with Blender's Python package: `pip install bpy pillow`, then `python tools/renders/scenes.py 1 56 hero`.

Manufacturer logos in `public/brands` are trademarks of their owners. Confirm permission before launch. To remove one, delete its `ratio` in `src/data/brands.ts` and the name appears as text.

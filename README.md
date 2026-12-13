# RooftopIQ website

Marketing website for RooftopIQ, which sells **AI voice agents, AI chat & SMS, custom dealer CRMs, lead generation and service-department automation** to US car dealerships.

Built with Next.js 16 (App Router), React 19, Tailwind CSS 4 and Motion. Deployed on Vercel; every push to `main` redeploys automatically.

## Pages

| Route | What it is |
| --- | --- |
| `/` | Home: live “night shift” call console, where-deals-leak section, auto-advancing product tabs, replace-your-stack table, 14-day trial timeline, trial window sticker, ROI calculator, reviews, FAQ, trial form |
| `/solutions/[slug]` | Six solution pages: AI Voice Agent, AI Chat & SMS, Dealer CRM & Integrations, Meta & Google Ads (with the sample ad video), Service Department AI, Reviews & Reputation |
| `/demo` | Interactive chat demo, voice-call demo (CRM record fills in as the call plays) and ROI calculator |
| `/pricing` | 14-day free trial (2 dedicated engineers), plans with pricing “coming soon”, add-ons |
| `/about`, `/contact` | Company story and the “Start free trial” form |
| `/privacy`, `/terms` | Legal pages |
| `/admin` | Password-protected **lead inbox**: read, search, export (CSV) and delete demo requests |

## Editing content (no coding needed)

| To change… | Edit |
| --- | --- |
| Company name, email, WhatsApp, booking link, social links, announcement bar | `src/config/site.ts` |
| **Client reviews** | `src/data/testimonials.ts` (see below) |
| Packages, prices and add-ons | `src/data/pricing.ts` |
| Solution pages (headlines, features, FAQs) | `src/data/solutions.ts` |
| Trial timeline, replace-your-stack table, integrations, home FAQ | `src/data/home.ts` |
| Trial contents and the two engineers | `src/data/trial.ts` |

Commit and push the change, and Vercel redeploys in about a minute.

### Client reviews

Reviews only appear on the live site when `approved: true`. The reviews section stays hidden until at least one is approved. The file contains draft quotes you can send to clients to edit and approve. Publish only words a real client said or signed off on, with their permission to use their name. The FTC's rule on fake reviews (16 CFR Part 465) applies to business websites.

## Where form submissions go

The “Start free trial” form posts to `/api/lead`, which delivers each lead to **every** destination you configure (Vercel → Project → Settings → Environment Variables; see `.env.example`):

1. **Vercel Blob (private)**: connect a Blob store under Vercel → Storage. Leads are saved as JSON files under `leads/YYYY-MM-DD/` and can be browsed in the Vercel dashboard.
2. **Webhook**: set `LEAD_WEBHOOK_URL` to a HighLevel inbound webhook, Zapier, Make, n8n or Slack URL.
3. **Email**: set `RESEND_API_KEY` and `LEAD_NOTIFY_EMAIL` (optional `LEAD_FROM_EMAIL`).

If no destination is configured, the form tells the visitor to contact you by email or WhatsApp instead, so leads are never silently lost.

Spam protection: a hidden honeypot field plus a minimum time on page.

### Lead inbox

Open `/admin` on the live site and sign in with the `ADMIN_PASSWORD` environment variable. It lists every lead saved in Vercel Blob, with search, CSV export and delete. To change the password, edit that variable in Vercel → Project → Settings → Environment Variables and redeploy; changing it signs everyone out.

## Local development

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run lint
```

## The sample ad video

`public/media/rooftopiq-ad.mp4` (10 s, 720×1280, H.264) is rendered from `tools/ad-video/scene.html`, an animated scene whose timeline is driven by `render(t)`. To change the copy or timing and re-render:

```bash
node tools/ad-video/render.js            # writes public/media/rooftopiq-ad.mp4 + poster
node tools/ad-video/render.js --stills 1,4.5,6.9,9.7 --out /tmp/stills   # quick previews
```

Requires Playwright (Chromium) and `ffmpeg`.

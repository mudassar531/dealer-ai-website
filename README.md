# RooftopIQ website

Marketing website for RooftopIQ, which sells **AI voice agents, AI chat & SMS, custom dealer CRMs, lead generation and service-department automation** to US car dealerships.

Built with Next.js 16 (App Router), React 19, Tailwind CSS 4 and Motion. Deployed on Vercel; every push to `main` redeploys automatically.

## Pages

| Route | What it is |
| --- | --- |
| `/` | Home: live “night shift” call console, vehicle-makes logo marquee, where-deals-leak section, “AI team” agent cards (one per department), auto-advancing product tabs, before/with RooftopIQ comparison table, interactive GM dashboard (sample data), replace-your-stack table, 14-day trial timeline, trial window sticker, ROI calculator, compliance and human hand-off section, reviews, FAQ, trial form |
| `/solutions/[slug]` | Six solution pages: AI Voice Agent, AI Chat & SMS, Dealer CRM & Integrations, Meta & Google Ads (with the sample ad video), Service Department AI, Reviews & Reputation |
| `/demo` | Interactive chat demo, voice-call demo (CRM record fills in as the call plays) and ROI calculator |
| `/pricing` | 14-day free trial (2 dedicated engineers), plans with pricing “coming soon”, add-ons |
| `/about`, `/contact` | Company story and the “Start free trial” form |
| `/privacy`, `/terms` | Legal pages |
| `/admin` | Password-protected **lead inbox**: read, search, export (CSV) and delete demo requests |

## Editing content live (no coding, no redeploy)

Sign in at **`/admin`** and open **Website content**. You can edit the announcement bar, home headline, trial length and engineer count, contact and WhatsApp details, social links, experience figures, client reviews, home FAQs, prices and plans. **Save and publish** updates the live website immediately.

Content is stored as JSON in the private Vercel Blob store (`content/<environment>/site.json`), so preview deployments never change the live site. Until something is saved, the defaults in `src/lib/content-schema.ts` are shown.

Text fields can use `{days}` and `{engineers}`; they're filled in from the trial settings.

Product copy (solution pages, the replace-your-stack and comparison tables, the AI agents, trial timeline) lives in `src/data/*.ts`; brand name and SEO in `src/config/site.ts`. The vehicle makes in the logo marquee are in `src/data/brands.ts`.

### Client reviews

Only reviews switched to "Show on website" appear, and the reviews section stays hidden until at least one is. Publish only words a real client said or approved, with their permission. The FTC's rule on fake reviews (16 CFR Part 465) applies to business websites.

## AI chat widget

Every public page has an **Ask our AI** chat in the bottom-right corner (WhatsApp moves to the bottom-left). Visitors describe their store and the assistant explains how RooftopIQ fits around it. For example, it works on top of the CRM and BDC campaigns a store already runs instead of asking them to switch.

- **Model:** Google Gemini 3.1 Flash-Lite by default (`gemini-3.1-flash-lite`, cheap and stable), streamed through `/api/chat`. When Google reports the model is busy (503), even mid-reply, it retries on `gemini-flash-lite-latest` and the widget restarts the reply cleanly; if nothing answers, the visitor gets a Try again button and the WhatsApp link.
- **Setup:** add `GEMINI_API_KEY` in Vercel → Project → Settings → Environment Variables, then redeploy. Without the key the widget stays hidden. `GEMINI_MODEL` optionally picks another model.
- **What it knows:** the system prompt is built in `src/lib/chat-knowledge.ts` from the same data the site shows (solutions, AI agents, integrations, trial, FAQs and plans from /admin), so it stays in step with the website. It's told never to invent prices, customers or results.
- **Limits:** messages are capped in length, the conversation is trimmed to the last 20 turns, and each visitor IP gets about 30 messages per 10 minutes.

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

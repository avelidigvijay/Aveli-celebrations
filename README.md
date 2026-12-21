# AVELI'S Interactive Digital Invitation Website

A luxury, traditional South Indian interactive digital invitation built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and **Lucide Icons**, ready for direct deployment on **Vercel**.

All event details, timings, blessings, cultural performers, venue address, and hosts are sourced directly from **`AVELIs Invitation - 2nd Jan 2027 @DNR warangal-English.pdf`** and centralized inside [`src/data/invitation.ts`](src/data/invitation.ts).

## PDF Reconciliation Notes

Where the PDF contained more accurate or complete information than the written prompt, the **uploaded PDF was treated as the authoritative source**:

| Field | Used from PDF (Authoritative) |
| --- | --- |
| Housewarming | Saturday, 2nd January 2027, **3:45 A.M.** |
| Morning Ritual | **Sudarshana Homam** — 6:00 A.M. |
| Naming & Ear Piercing | **8:30 A.M.** |
| Sri Laxminarayana Kalyanam | **9:30 A.M.** |
| Theertha Prasadam | **11:00 A.M.** |
| Cultural Programs | **4:15 P.M.** (includes exact performer names from PDF) |
| Dinner | **Lavish Dinner** — From **6:30 P.M. onwards** |
| Blessings & Invited By | Exact family names & titles from PDF |

You can edit any event, time, performer, or image at any time in `src/data/invitation.ts`.

## Features Included

- Full-screen cinematic carved teakwood double-door opening with golden light bloom & petal burst
- Traditional South Indian palette (antique gold, ivory, cream, sandalwood, deep maroon, leaf green, terracotta)
- Floating marigold/rose petals & glowing golden particles
- Live countdown timer to **2 January 2027, 3:45 A.M. IST**
- Interactive vertical Auspicious Events timeline
- Birthday & Cultural Programs stage showcase
- Venue section with custom watercolor illustration, confirmed Warangal address, interactive Google Maps embed & Get Directions button
- Hospitality section with traditional banana-leaf feast illustration
- Interactive filterable Photo Gallery with full-screen lightbox & mobile swipe support
- Validated RSVP form connected to `/api/rsvp` (honest unconfigured state until a backend is connected)
- Background music mute/unmute toggle (starts only after user interaction; plays the bundled track at `/audio/background-music.m4a` unless overridden via `NEXT_PUBLIC_BACKGROUND_AUDIO_URL`)
- Responsive mobile-first design with floating section navigation & SEO metadata

## Local Setup & Installation

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

To run a production build locally:

```bash
npm run build
npm run start
```

## Environment Variables (`.env.local`)

Copy `.env.example` to `.env.local` and configure whichever optional integrations you need:

1. **RSVP Backend** (choose one — no fake submissions are ever shown):
   - **Option A (`RSVP_WEBHOOK_URL`)**: Point to a Formspree endpoint, Google Apps Script web app, or custom webhook accepting JSON `POST`.
   - **Option B (`SUPABASE_URL` + `SUPABASE_SERVICE_ROLE_KEY`)**: Connect to a Supabase table named `rsvps` with columns `name (text)`, `attendees (int4)`, `attendance (text)`, `message (text)`.
2. **Google Maps Override** (optional):
   - `NEXT_PUBLIC_GOOGLE_MAPS_URL`
   - `NEXT_PUBLIC_GOOGLE_MAPS_EMBED_URL`
3. **Background Music Override** (optional):
   - Uses `/audio/background-music.m4a` by default. To replace it without editing code, place another audio file in `public/audio/` and set `NEXT_PUBLIC_BACKGROUND_AUDIO_URL=/audio/your-track.mp3`.

## Replacing Placeholder Gallery Photos

Add your real family, residence, children, and celebration photos into `public/images/` and update the `galleryItems` array in `src/data/invitation.ts` (set `isPlaceholder: false`).

## Deploying to Vercel

1. Push this project folder to a **GitHub** repository.
2. Go to [vercel.com](https://vercel.com), click **Add New → Project**, and import your repository.
3. Add your environment variables (from `.env.example`) under **Settings → Environment Variables**.
4. Click **Deploy**. Vercel automatically detects Next.js and builds the production app.

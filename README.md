# Rhythm StoryWorks — Public Marketing Website

> Where Stories Find Their Own Rhythm.

The public-facing website for Rhythm StoryWorks, a creative storytelling and digital marketing agency. Built with React 19, TypeScript, Vite, Tailwind CSS v4, React Router and Framer Motion.

## Pages

| Route | Page |
|---|---|
| `/` | Home: cinematic hero, services, featured work, process, industries, testimonials |
| `/about` | Agency story, mission and vision, values, process, team |
| `/services` | Seven services with detail blocks, plus engagement packages |
| `/portfolio` | Filterable masonry grid of reels, video, photography, branding and campaigns |
| `/clients` | Client roster, industries served, testimonials |
| `/case-studies` | Case study index |
| `/case-studies/:slug` | Case study detail with challenge, approach, results and quote |
| `/contact` | Validated enquiry form with WhatsApp handoff |

## Getting started

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check + production build to dist/
npm run preview    # serve dist/ locally
```

## Content

All copy, services, portfolio items, clients, testimonials and case studies live in [src/data/site.ts](src/data/site.ts). Edit that file to update the site. Brand contact details (email, phone, WhatsApp number, social links) are in the `brand` object at the top.

Imagery currently uses seeded placeholder photos from picsum.photos via the `img()` helper. Replace with real reels, stills and campaign media when available.

## Enquiry form

The contact form validates client-side and then:

1. If `VITE_ENQUIRY_ENDPOINT` is set (see `.env.example`), POSTs the enquiry as JSON to that URL. Point it at the internal application's `/api/enquiries` route handler, which saves the lead and triggers email and WhatsApp notifications.
2. Shows a success state with a prefilled WhatsApp click-to-chat link to the agency number.

Without an endpoint configured the form runs in front-end-only mode and the WhatsApp handoff is the lead channel.

## Brand

| Token | Hex | Tailwind class |
|---|---|---|
| Story Red | `#B92332` | `story` |
| Creative Black | `#111111` | `ink` |
| Charcoal | `#222222` | `charcoal` |
| Studio White | `#FFFFFF` | `studio` |
| Light Gray | `#F5F5F5` | `mist` |

Fonts: Syne (display) and Inter (body), loaded from Google Fonts. Logo assets are in `public/brand/`.

## Deployment

Static output in `dist/`. Deploy to Vercel, Netlify or any static host. For client-side routing, make sure unknown paths rewrite to `index.html` (Vercel does this automatically for Vite projects).

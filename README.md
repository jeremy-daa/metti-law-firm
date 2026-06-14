# Metti Law Firm Website — V4 Elite

**Next.js 15 · TypeScript · Tailwind CSS · App Router**  
**Version:** V4 Elite | **Updated:** June 2026  
**Designer/Architect:** Claude (Anthropic) for Sawla Tours / Bemnet  

---

## Quick Start (Developer)

```bash
# 1. Install dependencies
npm install

# 2. Check types
npm run type-check

# 3. Lint
npm run lint

# 4. Development server
npm run dev
# → http://localhost:3000

# 5. Production build
npm run build
npm start
```

---

## Project Structure

```
metti-law-elite/
├── app/                          # Next.js App Router pages
│   ├── layout.tsx                # Root layout — header, footer, schema, fonts
│   ├── page.tsx                  # Homepage
│   ├── about/page.tsx            # About the firm
│   ├── our-team/page.tsx         # Team profiles
│   ├── legal-services/
│   │   ├── page.tsx              # Services hub (all 17)
│   │   └── [slug]/page.tsx       # Individual service pages
│   ├── contact/page.tsx          # Contact + intake form
│   ├── faq/page.tsx              # FAQ accordion
│   ├── resources/
│   │   ├── page.tsx              # Resources hub
│   │   ├── insights/
│   │   │   ├── page.tsx          # Insights listing
│   │   │   └── [slug]/page.tsx   # Individual insight articles
│   │   ├── laws-and-policies/    # Laws reference
│   │   ├── institutions/         # Institutions directory
│   │   └── newsletter/           # Newsletter signup
│   ├── ai-summary/page.tsx       # AI/LLM entity summary
│   ├── disclaimer/page.tsx       # Legal disclaimer
│   ├── privacy-policy/page.tsx   # Privacy policy
│   ├── not-found.tsx             # 404 page
│   ├── globals.css               # Global styles + design tokens
│   ├── robots.ts                 # robots.txt generation
│   ├── sitemap.ts                # sitemap.xml generation
│   └── manifest.ts               # Web app manifest
│
├── components/                   # Reusable React components
│   ├── Header.tsx                # Sticky nav with dropdown + mobile drawer
│   ├── Footer.tsx                # Full footer with practice links + newsletter
│   ├── PageHero.tsx              # Dark hero banner (all inner pages)
│   ├── SectionHeader.tsx         # Eyebrow + display heading + intro
│   ├── ServiceCard.tsx           # Practice area card with hover accent
│   ├── Testimonials.tsx          # Auto-rotating testimonials carousel
│   ├── CTA.tsx                   # Dark call-to-action banner
│   ├── ContactForm.tsx           # Full intake form with validation
│   ├── AnimatedCounter.tsx       # Intersection-triggered count-up
│   ├── ButtonLink.tsx            # Polymorphic Link button
│   ├── AnnouncementBar.tsx       # Dismissible top bar
│   ├── BackToTop.tsx             # Scroll-to-top button
│   ├── Breadcrumbs.tsx           # Accessible breadcrumb nav
│   ├── WhatsAppButton.tsx        # Floating WhatsApp CTA
│   ├── CookieConsent.tsx         # Cookie banner
│   ├── JsonLd.tsx                # Schema.org structured data injector
│   ├── Logo.tsx                  # Brand logo component
│   ├── ScrollReveal.tsx          # IntersectionObserver reveal provider
│   └── FilterableResources.tsx   # Client-side resource filter
│
├── data/
│   └── site.ts                   # ALL content: site info, services, team, FAQs, insights
│
├── lib/
│   ├── metadata.ts               # buildMetadata() helper
│   ├── schema.ts                 # JSON-LD schema builders
│   ├── slug.ts                   # slugify() utility
│   └── serviceContent.ts         # Extended service page content
│
├── public/
│   ├── logo/                     # Brand assets (PNG + SVG)
│   ├── og/                       # OpenGraph image
│   ├── llms.txt                  # LLM/AI entity declaration
│   └── ai-index.json             # Machine-readable site index
│
├── next.config.mjs               # Security headers, image config, redirects
├── tailwind.config.ts            # Design tokens, color system, animations
├── tsconfig.json                 # TypeScript config
├── eslint.config.mjs             # ESLint config
└── package.json                  # Dependencies and scripts
```

---

## Design System

### Colors
| Token         | Hex       | Use                                  |
|---------------|-----------|--------------------------------------|
| `ink`         | #141312   | Primary text, dark backgrounds       |
| `navy`        | #24211d   | Secondary dark                       |
| `brass`       | #b98b2f   | Accent — gold, CTAs, highlights      |
| `brass-light` | #c9a84c   | Hover state for brass                |
| `brass-dark`  | #9a6f1e   | Pressed/dark brass                   |
| `ivory`       | #f9f7f4   | Page background                      |
| `parchment`   | #ede5d4   | Section alternates                   |
| `graphite`    | #4b5563   | Body text                            |
| `muted`       | #7c7169   | Subdued labels                       |

### Typography
| Role          | Font                  | Weight   |
|---------------|-----------------------|----------|
| Display/Serif | Cormorant Garamond    | 300–600  |
| Body/UI       | DM Sans               | 400–700  |

### Key CSS Classes (global)
- `.type-eyebrow` — small caps label
- `.type-display` — large serif display
- `.field-premium` — form input/select/textarea
- `.btn-primary` — brass filled button
- `.btn-outline` — white outline button (dark bg)
- `.btn-ghost` — dark outline button (light bg)
- `.grain-overlay` — film grain texture
- `.hero-grid-pattern` — subtle grid on dark sections
- `.section-weave` — SVG weave on parchment sections
- `.card-lift` — hover lift + shadow transition
- `.reveal` — scroll-triggered reveal animation
- `.stagger-children` — staggered child reveal

---

## Environment Variables

Required before launch — add to `.env.local` and hosting platform:

```env
# Email provider (choose one)
METTI_CONTACT_TO=info@mettita.com
RESEND_API_KEY=re_xxxxxxxxxxxx
# OR
SENDGRID_API_KEY=SG.xxxxxxxxxxxx
# OR
EMAIL_PROVIDER_API_KEY=xxxxxxxxxxxx

# Optional: CRM webhook
CRM_WEBHOOK_URL=https://...
```

---

## Pre-Launch Requirements

See `LAUNCH_CHECKLIST_V4.md` for the full 15-point checklist.

**Critical blockers (do not launch without):**
1. Connect `/app/api/contact/route.ts` to email provider
2. Verify and add bar admission credentials to About page
3. Replace team initials avatars with real photos
4. Create real branded OG image (1200×630px)
5. Legal review of disclaimer and privacy policy

---

## Key Data File: `data/site.ts`

All content lives in `data/site.ts`. This is the single source of truth for:
- Firm name, address, phone, email
- All 17 service definitions
- Team member profiles and bios
- FAQ questions and answers
- Legal insight articles
- Laws & policies references
- Institutions directory
- Site navigation items

**To update content, edit `data/site.ts` only.** All pages pull from this file automatically.

---

## Deployment (Vercel — Recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel --prod
```

Or connect GitHub repo to Vercel for automatic deployments on push to `main`.

---

## Build Output (Expected)

```
Route (app)                          Size
─────────────────────────────────────────
/                                    ~85kb
/about                               ~42kb
/legal-services                      ~52kb
/legal-services/[slug] (×17)         ~38kb
/our-team                            ~38kb
/contact                             ~44kb
/faq                                 ~36kb
/resources/insights (×3)             ~35kb
/resources/laws-and-policies         ~38kb
/resources/institutions              ~36kb
/resources/newsletter                ~38kb
/ai-summary                          ~30kb
...
Total static pages: 43+
```

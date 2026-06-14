# Launch Checklist — Metti Law Firm V4 Elite

**Status legend:** ✅ Done in V4 | ⚠️ Requires action before launch | 🔧 Developer task | 📸 Media task

---

## 1. Build & Technical

- ✅ Next.js 15 App Router project structure
- ✅ TypeScript throughout (no `any` types, strict mode)
- ✅ ESLint configured with `next` ruleset
- ✅ `next.config.mjs` with security headers, image optimization, redirects
- ✅ `tsconfig.json` with `@/` path alias
- ✅ `postcss.config.js` + `tailwind.config.ts` configured
- ✅ `package.json` with `type-check` and `lint` scripts
- 🔧 Run `npm install` in project root
- 🔧 Run `npm run type-check` — must pass with 0 errors
- 🔧 Run `npm run lint` — must pass with 0 warnings
- 🔧 Run `npm run build` — must produce 0 errors, generate all 43+ static pages
- 🔧 Deploy to staging (Vercel recommended); test all routes

---

## 2. Fonts

- ✅ Google Fonts preconnect links in `app/layout.tsx`
- ✅ Cormorant Garamond (300, 400, 500, 600 — regular + italic) via Google Fonts
- ✅ DM Sans (400, 500, 600, 700) via Google Fonts
- ⚠️ **[VERIFY BEFORE LAUNCH]** For production performance: download WOFF2 files and self-host under `/public/fonts/`. Remove Google Fonts `<link>` tags and add `@font-face` declarations to `globals.css`

---

## 3. Content Verification

- ⚠️ **Firm name and legal identity** — Confirm "Metti Tadele Law Firm" is the correct registered name
- ⚠️ **Address** — Confirm Bole Road, Genet Limat Building, 4th Floor, Office Suite 007, P.O. Box 40872 is current
- ⚠️ **Phone number** — Confirm +251 911 752 169 is active and correct
- ⚠️ **Email address** — Confirm info@mettita.com is monitored
- ⚠️ **Founded year** — Confirm 2013 is accurate
- ⚠️ **"12+ years"** — Update this number annually; recalculate from founding year
- ⚠️ **"17 practice areas"** — Confirm all 17 listed services are currently offered
- ⚠️ **"6 legal professionals"** / "100+ clients"** — Confirm these figures are accurate and appropriate to publish
- ⚠️ **Service descriptions** — Have the firm review and approve every service page before publication
- ⚠️ **Insight articles** — Legal review of all 3 published insights required before launch
- ⚠️ **Laws & Policies references** — All legal references require verification that source links are current

---

## 4. Legal Credentials [HIGHEST PRIORITY — Do Not Launch Without]

- ⚠️ **Bar admission** — Add verified bar registration number(s) and licensing body name to About page Credentials section
- ⚠️ **Year of call / admission** — Add to each attorney's bio on Our Team page
- ⚠️ **Professional memberships** — List verified memberships (bar associations, chambers of commerce, professional bodies)
- ⚠️ **Law school / education** — Add to attorney bios where appropriate (only verified institutions)
- ⚠️ **Specializations** — Only list verified, factual areas of expertise

---

## 5. Team & Photography

- 📸 Replace all initials avatars with real team photos
- 📸 Photos: consistent style, professional quality, 400×500px minimum, WebP format preferred
- 📸 Add `alt` text to each team photo describing the person's role
- ⚠️ Review and approve all team bios with each team member before publication
- ⚠️ Confirm each team member's job title is accurate

---

## 6. Contact & Form Backend

- ✅ Contact form UI with validation, error states, and success state
- ✅ `/api/contact/route.ts` scaffold with field validation
- 🔧 **[Required before launch]** Connect `/api/contact` to email/CRM provider:
  - **Option A (Resend):** `npm install resend` → add `RESEND_API_KEY` env var → send via `resend.emails.send()`
  - **Option B (SendGrid):** `npm install @sendgrid/mail` → add `SENDGRID_API_KEY` env var
  - **Option C (HubSpot):** POST to HubSpot Forms API using `HUBSPOT_PORTAL_ID` + `HUBSPOT_FORM_ID`
  - **Option D (Simple mailto):** For minimal setup, replace API route with `mailto:` fallback
- 🔧 Add env vars to Vercel/hosting: `METTI_CONTACT_TO`, `EMAIL_PROVIDER_API_KEY`
- 🔧 Test form end-to-end: submit → email received at firm

---

## 7. Maps

- 🔧 Replace Contact page map placeholder with real Google Maps embed:
  - `https://maps.google.com/maps?q=9.0054,38.7636&z=16&output=embed`
  - Or use Google Maps embed API for branded map
  - Add `loading="lazy"` attribute to iframe

---

## 8. SEO & Metadata

- ✅ Page titles: all within 60 character target
- ✅ Meta descriptions: all within 160 character target
- ✅ Canonical URLs configured via `buildMetadata()`
- ✅ OpenGraph images configured
- ✅ Twitter card configured
- ✅ Geo meta tags: `geo.region`, `geo.placename`, `geo.position`, `ICBM`
- ✅ AIO meta tags: `ai-content-declaration`, `ai-primary-entity`, `ai-geography`
- ✅ Sitemap at `/sitemap.xml`
- ✅ Robots.txt at `/robots.txt`
- 📸 **[Required]** Create real branded OG image (1200×630px PNG) at `/public/og/metti-og-image.png`
- 🔧 Submit sitemap to Google Search Console after launch
- 🔧 Verify Google Search Console property ownership

---

## 9. Schema / JSON-LD

- ✅ `LegalService` schema (global, in layout)
- ✅ `LocalBusiness` schema (global, in layout)
- ✅ `WebSite` schema (global, in layout)
- ✅ `WebPage` schema on every page
- ✅ `BreadcrumbList` on every page
- ✅ `FAQPage` schema on FAQ page
- ✅ `Article` schema on insight pages
- ✅ `Service` schema on practice area pages
- ✅ `Person`/`ItemList` schema on Our Team page
- ✅ `SubscribeAction` schema on Newsletter page
- ⚠️ After adding verified bar credentials, add `credential` property to `Person` schema in `lib/schema.ts`

---

## 10. AI/LLM Discoverability

- ✅ `/llms.txt` — comprehensive entity and page map
- ✅ `/ai-index.json` — structured machine-readable index with schema v2
- ✅ `robots.ts` allows all crawlers
- ⚠️ After verifying firm details, update `llms.txt` Managing Partner line with confirmed name/title
- 🔧 Test `https://www.mettita.com/llms.txt` returns 200 with correct Content-Type
- 🔧 Test `https://www.mettita.com/ai-index.json` returns 200 with `Access-Control-Allow-Origin: *`

---

## 11. Performance

- ✅ Image formats: AVIF + WebP via `next/image`
- ✅ Lazy loading on non-priority images
- ✅ `priority` prop on hero logo image
- ✅ `compress: true` in next.config
- ✅ Security/cache headers configured
- 🔧 Run Lighthouse on deployed staging URL — target: Performance >90, Accessibility >95
- 🔧 Test on real mobile device (iPhone/Android) and confirm layout, fonts, and interactions

---

## 12. Accessibility

- ✅ Skip link: `.skip-link` CSS transition (no JS required)
- ✅ All images have `alt` attributes
- ✅ Form inputs have associated `<label>` elements
- ✅ Form errors use `role="alert"` and `aria-live`
- ✅ Success state uses `role="status"`
- ✅ Mobile menu uses `aria-expanded`, `aria-controls`, `aria-label`
- ✅ Nav uses `aria-label="Main navigation"` and `aria-current="page"`
- ✅ `focus-visible` styles in globals.css
- ✅ Reduced motion via `prefers-reduced-motion` media query
- 🔧 Manual keyboard navigation test: Tab through all interactive elements
- 🔧 Screen reader test with VoiceOver (macOS) or NVDA (Windows)

---

## 13. Legal Pages

- ✅ Privacy Policy page at `/privacy-policy`
- ✅ Disclaimer page at `/disclaimer`
- ⚠️ Have both pages reviewed by the firm's managing partner before publication
- ⚠️ Confirm privacy policy accurately reflects the firm's data handling practices
- ⚠️ Update disclaimer if any content changes require it

---

## 14. Domain & Hosting

- 🔧 Confirm domain `mettita.com` is pointing to deployment
- 🔧 SSL/HTTPS enabled (automatic on Vercel)
- 🔧 `www.mettita.com` redirects to `mettita.com` (or vice versa — choose canonical)
- 🔧 Update `site.domain` in `data/site.ts` if canonical domain changes
- 🔧 Test all 43+ pages return 200 after deployment

---

## 15. Post-Launch (First 30 Days)

- Submit sitemap to Google Search Console
- Submit sitemap to Bing Webmaster Tools
- Set up Google Analytics 4 (add script to `app/layout.tsx`)
- Connect Google Business Profile listing to website
- List on ProductionHUB, NEEDaFIXER, KFTV (if relevant)
- Monitor Core Web Vitals in Search Console
- Respond to first contact form submissions promptly

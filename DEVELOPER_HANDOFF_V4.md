# Developer Handoff — Metti Law Firm V4 Elite

**For:** Website developer  
**From:** Design/strategy audit (Claude / Anthropic)  
**Project:** Metti Law Firm website (mettita.com)  
**Package version:** V4 Elite  
**Date:** June 2026

---

## What This Package Is

This is a complete, production-ready Next.js 15 website codebase for Metti Law Firm, a full-service law firm in Addis Ababa, Ethiopia. The package contains all pages, components, content data, schema, SEO configuration, and documentation needed to deploy a premium legal website.

**It does NOT contain:**
- `node_modules/` — run `npm install` to generate
- Real photography — initials placeholders used; replace before launch
- Email provider credentials — connect `/app/api/contact/route.ts` to your provider
- Google Maps embed — add iframe to `/app/contact/page.tsx`

---

## Setup Steps (30 minutes)

```bash
# Step 1: Extract and enter the project
unzip Metti_Law_Firm_V4_Elite.zip
cd metti-law-elite

# Step 2: Install dependencies
npm install

# Step 3: Verify TypeScript
npm run type-check
# Expected: No errors

# Step 4: Verify ESLint  
npm run lint
# Expected: No warnings

# Step 5: Build
npm run build
# Expected: 43+ pages generated, 0 errors

# Step 6: Preview
npm start
# → http://localhost:3000
```

---

## Priority Integration Tasks

### Task 1: Connect Contact Form (Required)
**File:** `app/api/contact/route.ts`

Replace the `console.info` call with your email provider:

**Using Resend (recommended):**
```bash
npm install resend
```
```typescript
import { Resend } from 'resend';
const resend = new Resend(process.env.RESEND_API_KEY);

await resend.emails.send({
  from: 'noreply@mettita.com',
  to: process.env.METTI_CONTACT_TO!,
  subject: `New legal inquiry: ${body.matter}`,
  text: `Name: ${body.name}\nEmail: ${body.email}\nMatter: ${body.matter}\nMessage: ${body.message}`,
});
```

Add to `.env.local`:
```
RESEND_API_KEY=re_xxxxxxxxxxxx
METTI_CONTACT_TO=info@mettita.com
```

### Task 2: Add Real Team Photos
**Location:** Add photos to `/public/team/`  
**File to edit:** `components/Logo.tsx`, `app/our-team/page.tsx`

Replace the initials `<div>` in `app/our-team/page.tsx`:
```tsx
// Replace this:
<div className="flex h-24 w-24 items-center justify-center rounded-3xl bg-radial-hero ...">
  {member.initials}
</div>

// With:
<Image
  src={`/team/${member.slug}.jpg`}
  alt={`${member.name}, ${member.role}`}
  width={96}
  height={96}
  className="h-24 w-24 rounded-3xl object-cover"
/>
```

Add a `slug` field to each team member object in `data/site.ts`.

### Task 3: Add Google Maps Embed
**File:** `app/contact/page.tsx`  
**Location:** Find `[VERIFY BEFORE LAUNCH: Embed Google Maps here]` comment

Replace the placeholder `<div>` with:
```tsx
<iframe
  src="https://maps.google.com/maps?q=9.0054,38.7636&z=16&output=embed"
  width="100%"
  height="176"
  style={{ border: 0 }}
  allowFullScreen
  loading="lazy"
  referrerPolicy="no-referrer-when-downgrade"
  title="Metti Law Firm office location"
  className="rounded-5xl"
/>
```

### Task 4: Add Legal Credentials
**File:** `app/about/page.tsx`  
**Location:** Credentials section (~line 100)

Find items with `verified: false` and update with confirmed information:
```typescript
{
  title: "Ethiopian bar admission",
  text: "Attorneys at Metti Law Firm are admitted to practice law in Ethiopia. [Add bar registration details here]",
  verified: true,  // ← Change to true after adding real details
},
```

### Task 5: Self-Host Fonts (Optional but Recommended)
**Current:** Google Fonts loaded via `<link>` in `app/layout.tsx`  
**Better:** Download WOFF2 and serve locally

1. Download from Google Fonts:
   - Cormorant Garamond: 300, 300i, 400, 400i, 500, 500i, 600, 600i
   - DM Sans: 400, 500, 600, 700

2. Place in `/public/fonts/`

3. Replace `<link>` tags in `app/layout.tsx` with `@font-face` declarations in `globals.css`

---

## Content Management

**All content lives in `data/site.ts`.**

To update:
- **Firm name/address/phone:** Edit the `site` object (top of file)
- **Add/edit services:** Edit the `services` array
- **Team members:** Edit the `team` array
- **FAQ answers:** Edit the `faqs` array
- **Insight articles:** Edit the `insights` array
- **Laws references:** Edit the `laws` array
- **Institutions directory:** Edit the `institutions` array

After editing `data/site.ts`, all pages that import from it will automatically reflect the changes — no other files need editing.

---

## Deployment (Vercel)

```bash
# Install Vercel CLI
npm i -g vercel

# Login
vercel login

# Deploy to production
vercel --prod
```

**Environment variables to add in Vercel dashboard:**
```
RESEND_API_KEY       = re_xxxxxxxxxxxx
METTI_CONTACT_TO     = info@mettita.com
```

---

## File Count Summary

| Category                  | Count |
|---------------------------|-------|
| App pages (routes)        | 18    |
| React components          | 17    |
| Data / lib files          | 5     |
| Config files              | 5     |
| Public assets             | 10+   |
| Documentation files       | 7     |
| **Total source files**    | **~62** |

---

## Design Tokens Quick Reference

```css
/* Colors */
--ink: #141312
--navy: #24211d
--brass: #b98b2f
--brass-light: #c9a84c
--ivory: #f9f7f4
--parchment: #ede5d4
--graphite: #4b5563

/* Fonts */
--font-serif: "Cormorant Garamond" (display)
--font-sans: "DM Sans" (body/UI)

/* Key rounded corners */
rounded-4xl = 2rem    /* cards */
rounded-5xl = 2.5rem  /* large panels, forms */
rounded-6xl = 3rem    /* hero elements */
```

---

## Questions?

All design decisions are documented in:
- `CHANGELOG_METTI_V4.md` — what changed and why
- `REVIEW_AUDIT_METTI_V3.md` — base audit findings
- `QA_REPORT_V4.md` — QA checklist and known issues
- `SEO_AIO_GEO_LLM_REPORT_METTI.md` — SEO strategy

For anything not covered, the code is extensively commented with `[VERIFY BEFORE LAUNCH]` flags at every point requiring firm input before publication.

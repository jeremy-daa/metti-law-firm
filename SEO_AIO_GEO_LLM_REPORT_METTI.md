# SEO_AIO_GEO_LLM_REPORT_METTI

## Strategy
The V3 site targets high-intent legal-service and Ethiopia-market queries without keyword stuffing. The primary semantic entity is Metti Law Firm as a LegalService / LocalBusiness in Addis Ababa, Ethiopia.

## Metadata rules implemented
- Titles are generated through `buildMetadata()` and trimmed to a practical 64-character ceiling.
- Meta descriptions are trimmed to a practical 160-character ceiling.
- Each major page has a clear canonical URL, Open Graph, Twitter card, and keywords array.

## Keyword clusters
- Brand: Metti Law Firm, Metti Tadele Law Firm.
- Local: law firm in Ethiopia, Addis Ababa law firm, legal services in Ethiopia.
- Business intent: corporate lawyer Ethiopia, investment lawyer Ethiopia, regulatory legal counsel Ethiopia.
- Sector/service intent: tax and customs lawyer Ethiopia, employment law Ethiopia, dispute resolution Ethiopia, aviation law Ethiopia, telecom law Ethiopia, NGO compliance Ethiopia.

## AIO/GEO/LLM readiness
- `/llms.txt` summarizes the firm and crawl-friendly rules for AI systems.
- `/ai-index.json` provides structured entity, service, page, and insight data.
- Internal links connect service cards, service pages, contact CTAs, resources, and insights.
- Schema is designed to match visible page content and avoids fake ratings or unverifiable claims.

## Schema map
- Sitewide: LegalService, LocalBusiness, WebSite.
- Core pages: WebPage, AboutPage, ContactPage, FAQPage, CollectionPage.
- Legal services hub: ItemList + Service summaries.
- Individual practice pages: Service + BreadcrumbList + WebPage.
- Insights: Article + BreadcrumbList.
- FAQ: FAQPage.
- Newsletter: SubscribeAction.

## Final recommendations
- Add verified lawyer/bar registration details if the firm approves publication.
- Add real attorney/person schema details only for verified profiles.
- Add Google Business Profile and map details after final NAP verification.
- Avoid publishing reviews/testimonials until client permission and authenticity are confirmed.

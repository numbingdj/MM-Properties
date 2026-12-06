---
name: seo-ranking
description: "Use when improving search rankings, technical SEO, local SEO, metadata, structured data, sitemap, robots, Core Web Vitals, or organic discoverability for this Next.js real-estate website."
---

# SEO Ranking

## Workflow

1. Define the primary query, search intent, and target geography before changing copy.
2. Audit title, description, canonical URL, robots directives, headings, internal links, sitemap, robots.txt, structured data, and social metadata.
3. Prefer original, location-specific content over keyword repetition.
4. Create one clear primary H1 and a logical H2/H3 hierarchy for each route.
5. Use `metadata` and Next.js route conventions in `src/app/`; do not duplicate conflicting canonical tags.
6. Validate JSON-LD with concrete business facts. Never publish placeholders or unsupported claims.
7. Keep sitemap URLs real and reachable. Include only indexable canonical routes.
8. Add local-business, service, FAQ, breadcrumb, and area-page structured data only when the visible page contains equivalent content.
9. Optimize largest content, fonts, images, third-party scripts, and server-rendered output for Core Web Vitals.
10. Record the findings and changed files, then run build and HTTP metadata checks.

## Mumbai Real-Estate Rules

- Use natural terms such as property consultant Mumbai, flats in Borivali, and Western Suburbs location pages.
- Prefer dedicated area and service routes over a single keyword-heavy landing page.
- Include accurate RERA, address, phone, email, project, price, and review details only when verified.
- Do not invent scarcity, savings, ratings, review counts, or local popularity.

## Validation

- Inspect `/sitemap.xml`, `/robots.txt`, canonical, title, and description through the built site.
- Verify every structured-data script parses as valid JSON.
- Verify there is exactly one H1 and no broken internal links.
- Confirm no placeholder verification code, phone number, or fake social proof remains.
- Run a production build and Lighthouse or equivalent field-oriented checks where available.

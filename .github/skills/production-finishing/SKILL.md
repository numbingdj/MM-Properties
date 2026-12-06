---
name: production-finishing
description: "Use when completing a website for production, reviewing implementation quality, fixing visual regressions, validating responsive UX, accessibility, performance, SEO, security, and deployment readiness."
---

# Production Finishing

## Workflow

1. Read the relevant route and components before editing. Preserve the existing design system unless the task requires a deliberate change.
2. Audit desktop, tablet, 375px mobile, and narrow 320px layouts for overflow, clipped content, and touch targets.
3. Validate keyboard navigation, visible focus, semantic landmarks, heading order, labels, ARIA state, and reduced-motion behavior.
4. Replace placeholders, dummy URLs, fake ratings, unavailable assets, console logging, and development-only behavior before launch.
5. Check external links, phone and WhatsApp links, form submissions, loading/empty/error states, and 404 behavior.
6. Optimize image dimensions and formats, font loading, bundle weight, animation cost, and unnecessary client components.
7. Verify SEO metadata, canonical URL, sitemap, robots.txt, social cards, structured data, and one clear primary heading.
8. Run lint and the production build. Inspect server logs and browser console for runtime errors.
9. Test with JavaScript enabled and with motion preferences; never let the critical content depend only on animation.
10. Finish with a concise change summary, residual risks, and deployment blockers.

## Release Gates

Do not mark the task complete until:

- There are no lint or build errors.
- The app has no horizontal overflow at tested widths.
- Primary navigation and conversion actions work by keyboard and pointer.
- Form fields have labels, autocomplete, validation, and submit feedback.
- There are no placeholder contact details or verification secrets.
- Images and metadata are launch-ready.
- No server process competes with a production build.

## Quality Standard

Prefer clear hierarchy, restrained motion, intentional spacing, consistent radius and typography, strong contrast, honest claims, and fast feedback. Avoid visual decoration that obscures usability or conversion intent.

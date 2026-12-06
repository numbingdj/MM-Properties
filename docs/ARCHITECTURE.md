# Architecture

## Overview

PropSmart Mumbai is a statically composed Next.js landing website. The route structure is currently centered on the home page, with reusable React components for individual marketing sections.

## Routing

The App Router entry points are:

- `src/app/page.js`: Home-page composition
- `src/app/layout.js`: Shared HTML shell, global CSS, metadata, and JSON-LD
- `src/app/sitemap.js`: Search-engine sitemap configuration

## Component Model

Components in `src/app/components/` represent independent sections of the landing page. Each section may have a corresponding CSS Module to keep styles scoped to that component.

`src/app/page.js` acts as the page-level composition root. It imports and orders all major sections, including navigation, hero content, social proof, services, locations, FAQs, footer, and the mobile CTA.

## Styling

The project combines:

- `src/app/globals.css` for global and shared styles
- Component CSS Modules for section-specific styles
- Tailwind CSS configuration for utility-based styling

## SEO

Search and social metadata are configured in `src/app/layout.js`, including:

- Page title and description
- Open Graph metadata
- Twitter card metadata
- Canonical URL
- Robots directives
- RealEstateAgent/LocalBusiness JSON-LD
- FAQ JSON-LD

The sitemap is generated separately through `src/app/sitemap.js`.

## Lead and External Integrations

The current implementation uses direct external links rather than a backend API:

- WhatsApp links use `https://wa.me/`
- No server-side form endpoint is currently implemented
- Components using React Hook Form may require a submission endpoint or third-party provider before production use

## Public Assets

Static assets in `public/` can be referenced with root-relative paths, such as `/og-image.jpg`.

## Extension Points

Future additions should preserve separation between:

- Route-level composition
- Reusable marketing components
- Scoped component styles
- Global configuration and metadata
- External lead/submission integrations

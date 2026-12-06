# PropSmart Mumbai / MM Properties

A Next.js website for MM Properties, a Mumbai real-estate consulting service focused on the Dahisar–Malad Western Suburbs corridor.

## Features

- Responsive property consulting landing page
- Service, location, process, testimonial, FAQ, and contact sections
- WhatsApp lead CTA
- Mobile sticky action bar
- SEO metadata and JSON-LD structured data
- Mumbai real-estate keyword targeting
- Modular CSS per page component

## Tech Stack

- Next.js 14 (App Router)
- React 18
- Tailwind CSS 4
- Framing Motion
- React Hook Form
- React Icons
- ESLint

> Note: Some components use CSS Modules while Tailwind is also configured through PostCSS.

## Getting Started

### Prerequisites

- Node.js 18 or newer
- npm

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open `http://localhost:3000`.

### Production Build

```bash
npm run build
npm start
```

### Lint

```bash
npm run lint
```

## Project Structure

```text
src/
  app/
    components/       # Landing-page sections and UI components
    globals.css       # Global styles
    layout.js         # Root layout and SEO metadata
    page.js           # Home page composition
    sitemap.js        # Sitemap configuration
public/               # Static images and public assets
```

Additional technical documentation is available in [`docs/`](./docs/).

## Key Pages and Sections

The home page is assembled in `src/app/page.js` from reusable components such as:

- `Navbar`
- `Hero`
- `Services`
- `MumbaiLocations`
- `HowItWorks`
- `Testimonials`
- `FAQ`
- `Footer`
- `MobileStickyBar`

## Configuration Notes

- Business metadata is maintained in `src/app/layout.js`.
- The current home page, layout, and sitemap use the MM Properties brand.
- Replace placeholder phone numbers, email addresses, verification codes, and social profiles before public deployment.
- Add final Open Graph and social preview assets to `public/` when available.

## Deployment

The project can be deployed on any platform that supports Next.js. For Vercel:

1. Import the repository.
2. Set the root directory to this project folder.
3. Use the default Next.js build settings.
4. Add production environment variables if/when external integrations are added.

## Documentation

- [Architecture](./docs/ARCHITECTURE.md)
- [Development Guide](./docs/DEVELOPMENT.md)
- [UI/UX Guidelines](./docs/UI_UX_GUIDELINES.md)
- [UI Preview Assets](./docs/previews/README.md)
- [Lead Email Setup](./docs/EMAIL_SETUP.md)

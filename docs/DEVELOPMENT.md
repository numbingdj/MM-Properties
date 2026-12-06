# Development Guide

## Local Setup

1. Install Node.js 18 or newer.
2. Run `npm install` from the project directory.
3. Start the development server with `npm run dev`.
4. Open `http://localhost:3000`.

## Available Commands

| Command | Purpose |
|---|---|
| `npm run dev` | Start the Next.js development server |
| `npm run build` | Create a production build |
| `npm start` | Run the production build |
| `npm run lint` | Run ESLint |

## Editing the Page

The home page composition is in `src/app/page.js`. Add, remove, or reorder component imports there to change the landing-page section order.

Section components are stored in `src/app/components/`. When creating a new section:

1. Add a React component file.
2. Add a matching CSS Module if scoped styles are needed.
3. Import and render the component in `src/app/page.js`.

## Styling Guidelines

- Use `src/app/globals.css` for base elements and truly global styles.
- Prefer component CSS Modules for section-specific styling.
- Keep interactive and responsive styles in the relevant component module.
- Preserve existing class and responsive naming conventions.

## SEO and Metadata

Update business name, domain, contact details, keywords, and Open Graph values in `src/app/layout.js`.

Before launch:

- Replace placeholder phone and email values.
- Replace the Google verification placeholder.
- Confirm canonical and Open Graph URLs.
- Add production image assets.
- Validate FAQ and local-business structured data.

## External Links

WhatsApp and other external contact URLs should be centralized or made configurable as the project grows. Current placeholders include:

- `+91-XXXXXXXXXX`
- `https://wa.me/91XXXXXXXXXX`
- `hello@mmproperty.in`

## Quality Checklist

Before deployment:

- Run `npm run lint`
- Run `npm run build`
- Test desktop and mobile layouts
- Verify all links and CTAs
- Test navigation and sticky mobile actions
- Replace all placeholder business information
- Verify metadata and social preview assets

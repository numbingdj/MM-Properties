# UI/UX Guidelines

## Product Principles

- Keep the primary action clear: help users request a free property consultation.
- Build trust with concrete, accurate information; avoid fake scarcity or exaggerated claims.
- Keep the page scannable with a clear hierarchy: headline, benefit, proof, action.
- Use warm, restrained urgency only when it is real.

## Visual Design

- Use the existing design tokens in `src/app/globals.css`.
- Maintain consistent radius, spacing, color, shadow, and typography values.
- Use orange for primary actions and green only for positive or WhatsApp actions.
- Preserve strong contrast for text on dark and light surfaces.
- Avoid relying on color alone to communicate state.

## Layout and Responsiveness

- Test at 320, 375, 768, 1024, and 1440 pixels.
- Preserve readable line lengths and avoid oversized headings on narrow screens.
- Keep fixed/sticky controls from covering important content.
- Stack complex grids and keep primary actions full width on mobile.
- Protect against horizontal overflow.

## Forms

- Show a visible label for every field.
- Explain validation clearly beside the relevant field.
- Disable progress only when required input is genuinely missing.
- Use appropriate `inputMode` and `autoComplete` values.
- Use 16px or larger font sizes for text fields on mobile.
- Preserve user-entered values when navigating between form steps.

## Navigation and Interactions

- Provide a visible keyboard focus state.
- Support Escape for closing the mobile menu.
- Lock body scrolling while a full-screen navigation panel is open.
- Do not trap keyboard focus unintentionally.
- Provide hover, pressed, focus, and disabled states for interactive elements.
- Use `prefers-reduced-motion` and avoid motion that is essential to understanding.

## Accessibility

- Include a skip link for keyboard users.
- Use semantic headings and landmarks.
- Add accessible names to icon-only buttons and links.
- Use `aria-expanded` and `aria-controls` for disclosure controls.
- Keep form controls keyboard operable.
- Maintain at least 44px touch targets for primary mobile actions.

## Quality Checklist

Before shipping UI changes:

1. Run lint and the production build.
2. Test desktop, tablet, and mobile widths.
3. Test keyboard-only navigation.
4. Test form steps and validation states.
5. Verify the mobile menu opens, closes, and restores scrolling.
6. Confirm all CTAs use real, launch-ready contact information.
7. Capture and review full-page screenshots for layout regressions.

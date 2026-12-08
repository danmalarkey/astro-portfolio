# Design System

Version: 1.0  
Last Updated: May 11, 2026

## Purpose

Provide a single source of truth for visual decisions, interaction patterns, accessibility requirements, and implementation standards.

## Core Principles

- Consistency over novelty.
- Accessibility is a release requirement, not a nice-to-have.
- Use design tokens first, literals second.
- Use REM units for spacing, sizing, and type.
- Prefer semantic HTML over ARIA where possible.

## Unit System

- Base font size: `1rem = 16px`
- Do not use `px` for spacing, sizing, or typography.
- Use REM for layout and type scale.

## Color Tokens

Core site tokens are defined in `src/styles/global.scss` under `:root`.
The landing-page language is captured as reusable foundation tokens in `src/styles/settings/_visual-language.scss`.

The Swiss homepage and About page load [Swiss tokens](../src/styles/settings/swiss-tokens.css) through their shared layout. The tokens cover paper and charcoal surfaces, text and divider colors, typography, spacing, the responsive grid, and motion. They apply within `.swiss`.

Swiss link fills and control states use `--interactive-accent` for the current surface. Text over that fill uses `--text-on-interactive-accent`. Charcoal sections switch both tokens together, and paper panels inside those sections restore the paper pair.

- `--color-background-canvas`: Primary page background
- `--color-background-surface`: Primary elevated surface
- `--color-background-surface-alt`: Secondary elevated surface
- `--color-border-subtle-dark`: Dark border token
- `--color-text-primary`: Primary foreground text
- `--color-text-muted`: Secondary foreground text
- `--color-accent-primary`: Brand accent (yellow)
- `--color-accent-soft`: Low-emphasis brand accent

## Radius Tokens

- `--radius-sm`
- `--radius-md`
- `--radius-lg`
- `--radius-pill`

## Spacing Tokens

- `--spacing-xs`
- `--spacing-sm`
- `--spacing-md`
- `--spacing-lg`
- `--spacing-xl`
- `--spacing-2xl`
- `--spacing-3xl`
- `--spacing-4xl`

Use spacing tokens for margins, paddings, and gaps whenever practical.

## Size Tokens

- `--size-touch-target-min`: Minimum interactive target size (`2.75rem`)
- `--size-focus-ring`: Focus outline width

## Typography

- Body font: Geist
- Display/heading accent: Cal Sans
- The homepage uses Playfair Display for its serif typography through `--serif`, with Newsreader as a fallback.
- Font weight tokens: `--font-weight-light`, `--font-weight-regular`, `--font-weight-medium`, `--font-weight-semibold`, `--font-weight-bold`
- Keep heading hierarchy semantic (`h1 -> h2 -> h3`)
- Avoid fixed pixel typography; use REM and clamp patterns.

### Vertical rhythm

The [shared rhythm tokens](../src/styles/settings/rhythm.css) are loaded by both site layouts. Paragraphs and list items inherit `--line-height-body`. Long-form articles use `--line-height-reading` for both.

| Relationship | Token | Default |
| --- | --- | --- |
| Label to heading | `--space-label-heading` | `0.5rem` |
| Heading to its content | `--space-heading-content` | `0.75rem` |
| Paragraph to paragraph | `--space-paragraph` | `1rem` |
| Item to item in a prose list | `--space-list-item` | `0.25rem` |
| Related content groups | `--space-content-group` | `1.5rem` |

The Swiss `.editorial-prose` pattern applies the local text relationships to its direct children. Use the section grid to set larger spacing with `--spacing-content-gap` or the page interval. Assign each transition to a single margin or gap.

### Swiss primary button

Use the [primary button style](../src/styles/components/primary-button.css) for prominent commercial actions or task completion. Apply `.primary-button` on light surfaces and add `.primary-button--on-dark` on charcoal surfaces. Use an anchor for a destination and a native button for an in-page action. An optional `LinkArrow` sits inside the control.

The `.primary-button--outline-on-dark` variant starts with paper fill. Hover and keyboard focus reveal a charcoal face with paper text. Render matching content in two `.primary-button-face` elements. Add `.primary-button-face--outline` and `aria-hidden="true"` to the second face.

For an unavailable native button, set `disabled`. While a task is pending, use `disabled` and `aria-busy="true"` and update the label to describe the pending action. The shared style supplies the state colors, focus ring, and reduced-motion behavior.

## Visual Language Tokens

The homepage establishes the current visual direction for the site. Treat these as foundation tokens, not page components.

- `--ds-background`, `--ds-surface`, `--ds-surface-strong`
- `--ds-border`, `--ds-border-soft`
- `--ds-text`, `--ds-text-muted`, `--ds-text-soft`
- `--ds-shell`, `--ds-outer-gap`, `--ds-section-gap`, `--ds-panel-gap`
- `--ds-type-*` and `--ds-mobile-type-*`
- `--ds-tracking-*`
- `--ds-button-*`

Use the `--ds-*` layer when carrying this language across remaining pages. Page-scoped aliases such as `--home-v3-*` may remain for compatibility, but new shared styling should reference the design-system tokens directly.

## Layout Rules

- Use existing grid system in `src/styles/settings/_grid.scss`
- Keep content aligned to shared column starts/spans
- Use constrained containers for hero and feature blocks

## Class Naming Convention

- Use `block-element--modifier`
- Do not use double underscore element syntax (`__`)
- Keep names descriptive and domain-oriented (avoid cryptic abbreviations)

## Motion and Effects

- Favor subtle motion and effects that support hierarchy
- Respect `prefers-reduced-motion`
- Avoid decorative effects that reduce readability

## Accessibility Requirements (WCAG AA 2.2)

Before finalizing frontend work:

- Run the checklist in `docs/wcag-aa-2.2-compliance-check.md`
- Verify color contrast targets
- Ensure full keyboard operability
- Ensure visible focus indicators
- Ensure semantic structure and valid HTML

A component/feature is only done when the WCAG answer is: **YES**.

## Interaction Baselines

- Interactive elements must have visible `:focus-visible`
- Touch targets should be at least `2.75rem` (44px)
- Do not remove focus styles without replacement

## Component Patterns (Current Site)

- Hero feature card with constrained width and surface elevation
- Mixed content cards (image-backed + editorial proof metrics + engagement cards)
- Homepage narrative flow:
  - Hero
  - leadership across the organization
  - about and proof
  - selected impact
  - ways to engage
  - close CTA
- Section transitions with controlled visual rhythm
- Persistent decorative background effects must not block content legibility

## Documentation Map

- Frontend standards: `docs/frontend-implementation-standards.md`
- WCAG checklist: `docs/wcag-aa-2.2-compliance-check.md`
- Global tokens/styles: `src/styles/global.scss`
- Grid/settings: `src/styles/settings/_grid.scss`, `src/styles/settings/_typography.scss`

## Maintenance Notes

When adding new design decisions:

1. Add or update tokens first.
2. Update this document.
3. Reference the token in implementation.
4. Re-run accessibility checks.

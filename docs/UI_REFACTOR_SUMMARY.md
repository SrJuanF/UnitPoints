## UI Refactor Summary

### Scope

Unification of spacing, heading rhythm, palette consistency, and interactive micro-elements across landing, swap, dashboard, DAO, glossary, and admin surfaces.

### Key Changes

- Introduced utility classes: `section-title`, `heading-tight`, `subheading-muted`, `glass-panel`, `glass-panel-hover`, `glass-inline`, `glass-button`, `glass-button-primary`, `badge-soft`, `vstack-{xs|sm|md|lg|xl}`.
- Normalized hero section: reduced min-height, tighter top padding, compact badge, responsive heading scale, refined stats spacing.
- Reworked swap page background from saturated yellow-accent gradient to layered neutral dark gradients for contrast harmony.
- Standardized swap ancillary components (liquidity, stats, recent swaps) with cohesive glass surfaces and micro-label system.
- Converted major headers (Glossary, DAO, Dashboard, Admin) to `section-title` + subheading pattern.
- Added scroll indicator redesign: glass, adaptive fade, reduced-motion compliance, extracted reusable component with anchor target and custom keyframes.

### Accessibility & Motion

- Added `prefers-reduced-motion` safeguard disabling scroll indicator animation.
- Decorative indicator now actionable (anchor) with meaningful aria-label.

### Performance Considerations

- Reduced oversized gradients; reused utilities to lower stylesheet duplication.
- Will-change only on animated element (scroll dot) to avoid layout thrash.

### Recommended Next Steps

1. Audit remaining components (notifications, leaderboard, proposals list) for adoption of utilities.
2. Extract a design tokens doc mapping OKLCH values to semantic roles.
3. Add Storybook or MDX style guide showing each utility in isolation.
4. Implement color contrast automated tests for text over glass surfaces.
5. Refine dark/light mode parity once light mode is introduced.

### Utility Reference (Quick)

| Utility                    | Purpose                                                    |
| -------------------------- | ---------------------------------------------------------- |
| section-title              | Consistent display heading scale + weight + spacing        |
| vstack-\*                  | Controlled vertical rhythm without ad-hoc margins          |
| glass-panel / glass-inline | Translucent card and inline surfaces                       |
| glass-button / badge-soft  | Frosted interactive affordances                            |
| animate-scroll-dot         | Keyframed scroll affordance (with reduced-motion fallback) |

### Status

All planned spacing & palette alignment tasks completed. This document should accompany future component contributions as a baseline reference.

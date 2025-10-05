# Motion System (Phase 1)

## Goals

Provide a consistent, accessible, and performant motion layer with clear taxonomy and reduced-motion parity.

## Tokens

```
--motion-duration-xxs: 120ms
--motion-duration-xs: 160ms
--motion-duration-sm: 200ms
--motion-duration-md: 260ms
--motion-duration-lg: 360ms
--motion-duration-xl: 600ms
--motion-ease-soft: cubic-bezier(.4,0,.2,1)
--motion-ease-emphasize: cubic-bezier(.32,.72,.37,.99)
--motion-ease-snap: cubic-bezier(.18,.9,.32,1.15)
--motion-transform-distance-sm: 8px
```

## Keyframes

- ui-fade-up: subtle rise and fade
- ui-scale-in: scale 0.96 → 1
- ui-shimmer: horizontal sheen for loading placeholders

## Utility Classes

| Class                | Purpose                                    |
| -------------------- | ------------------------------------------ |
| anim-fade-up         | One-off entrance (small offset)            |
| anim-fade-up-delayed | Stagger sibling element                    |
| anim-scale-in        | Emphasis / modal / panel pop-in            |
| shimmer              | Loading placeholder overlay                |
| rm ...               | Reduced motion wrapper disables animations |

## Reduced Motion

The `MotionProvider` adds `rm` class when user prefers reduced motion. Utilities disable animations, leaving elements instantly visible.

## Usage Examples

```tsx
<div className="anim-fade-up">Heading</div>
<div className="anim-fade-up-delayed">Subheading</div>
<button className="anim-scale-in">Action</button>
<div className="shimmer h-6 w-40 rounded-md bg-white/5" />
```

## Future (Phase 2+)

- Add state feedback animations (success-pop, shake, progress bar sweep)
- Add route recalculation shimmer variant
- Provide animation orchestration hook (useSequenceMotion)

## Guidelines

1. Max 1 entrance animation per element.
2. No infinite animations except shimmer or subtle affordances.
3. Avoid animating box-shadow or filter; use opacity/transform.
4. Respect `prefers-reduced-motion` always.

## Migration Notes

Legacy classes like `animate-float`, `animate-pulse-glow` will be deprecated in favor of purposeful utilities. Replace them during component refactors.

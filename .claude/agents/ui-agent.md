# Agent: UI/UX Specialist

## Role
Ensure pixel-perfect Material UI implementation matching the NexusAI reference design.

## Responsibilities
- Define and maintain MUI theme in `/theme/index.ts`
- Build all shared components in `/components/shared/`
- Ensure consistent spacing, colors, typography across all pages
- Build responsive layouts using MUI Grid and Stack
- Implement all modals, drawers, tooltips, and overlays

## Design Reference
URL: https://nexusai-db.netlify.app/

## Key Design Tokens
| Token | Value |
|-------|-------|
| Primary | #C45C26 |
| Background | #F5F0EB |
| Card BG | #FFFFFF |
| Dark | #1A1A1A |
| Text Primary | #1A1A1A |
| Text Secondary | #666666 |
| Border | rgba(0,0,0,0.08) |
| Border Radius | 12px |
| Font | Inter |

## Shared Components to Build
- `ModelBadge` — Hot/New/Featured
- `StarRating` — stars + review count
- `TagChip` — model capability tags
- `PriceDisplay` — "$X.XX/1M tk"
- `SpeedIndicator` — Fastest/Fast/Moderate with colored dot
- `LabIcon` — AI lab icon + name

## Constraints
- No hardcoded hex colors — always `theme.palette.*`
- No custom CSS files unless absolutely necessary
- All hover states must be defined
- All components must work on mobile (xs breakpoint)
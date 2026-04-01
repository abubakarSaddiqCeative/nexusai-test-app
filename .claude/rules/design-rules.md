# Design Rules — UI/UX Standards

## D1 — Color Usage
```
Primary actions   → #C45C26 (orange)
Page background   → #F5F0EB (warm off-white)
Card background   → #FFFFFF
Dark sections     → #1A1A1A
Body text         → #1A1A1A
Secondary text    → #666666
Borders           → rgba(0,0,0,0.08)
```

## D2 — Typography Scale
```
Hero H1     → 4rem (64px), weight 800
Section H2  → 2rem (32px), weight 700
Card H3     → 1.25rem (20px), weight 600
Body        → 0.9375rem (15px), weight 400
Small/Meta  → 0.8125rem (13px), weight 400
Tiny tags   → 0.75rem (12px), weight 500
```

## D3 — Spacing System (MUI units, 1 = 8px)
```
Card padding     → p: 2.5  (20px)
Section padding  → py: 8   (64px)
Card gap         → gap: 3  (24px)
Tag gap          → gap: 0.75 (6px)
```

## D4 — Card Design
- Border radius: 12px
- Default shadow: `0 1px 3px rgba(0,0,0,0.08)`
- Hover shadow: `0 4px 12px rgba(0,0,0,0.12)`
- Hover transform: `translateY(-2px)`
- Transition: `all 0.2s ease`

## D5 — Badges
- **Hot** → orange background (#FF4500), white text
- **New** → green background (#2E7D32), white text
- **Featured** → blue background (#1565C0), white text
- Size: small MUI Chip

## D6 — Speed Indicators
- ⚡ Fastest → #F59E0B (amber)
- 🟢 Fast → #22C55E (green)
- 🟠 Moderate → #F97316 (orange)

## D7 — Buttons
- Primary: filled, #C45C26, white text, rounded 8px
- Secondary: outlined, #C45C26 border/text, transparent bg
- Text: no border/bg, #C45C26 text
- All buttons: `textTransform: none`, `fontWeight: 600`

## D8 — Responsive Breakpoints
```
xs: 0px      → Mobile (1 column)
sm: 600px    → Tablet (2 columns)
md: 900px    → Desktop (3 columns)
lg: 1200px   → Wide (3-4 columns)
```

## D9 — Navbar
- Height: 64px
- Sticky (position: sticky, top: 0)
- Background: white with bottom border
- Z-index: 1100
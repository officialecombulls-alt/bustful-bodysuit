# Bustful Sculpt Bodysuit: design tokens

Source of truth: `reference/source.html` (supplied 2026-11-30). Screenshots: `ref-1440.png`, `ref-768.png`, `ref-390.png` (full page).
Page length at 390 px: 9881 px ≈ 11.7 phone screens (844 px). Target is ≤ 9.

## Colors
| Token | Value | Use |
|---|---|---|
| --ink | #2B1E22 | body text |
| --black / --plum / --focus | #5E2340 | buttons, accents, selected borders, final CTA background |
| --black-hover | #4A1A32 | button hover |
| --deep | #2E1A24 | announcement bar, footer |
| --muted | #74606A | secondary text |
| --line | #EEDDDD | borders, dividers |
| --nude-ground / --card | #FBF2F0 | shades + FAQ section background, review cards |
| --petal | #F6E4E3 | bento tiles, timer, table head |
| --stage | #F1E2DF | gallery stage |
| selected card bg | #FFFAF9 | |
| error | #A3233A | |
| stars | #C9853A (fill), #E5D3D5 (empty) | |
| shade swatches | Cocoa #5B3B31 · Black #1B1B1B · Nude #E3C29E | stage tints: #F1E0DC · #EDE5E6 · #F8EBE3 |

## Type
- Display: Manrope 600, letter-spacing -0.035em, line-height 1.05. Body: Figtree 400/500/600, 16px/1.6.
- Scale: 13 / 15 / 16 / 18 / 22 / 28 / 40 / 56 / 76.
- h-xl clamp(40px, 6.2vw, 76px) (product title; skill rule caps the long Shopify title at 22/20 px only if it breaks; here the title is short, "Sculpt Bodysuit").
- h-l clamp(34px, 4.4vw, 56px); h-m clamp(28px, 3vw, 40px); lede 18px.
- Price now 30px/500; was 18px strikethrough; save 15px/600 plum.

## Layout
- Max width 1320px; margin 40px (20px ≤ 760px); 12-column grid, gutter 24px (16px ≤ 760px).
- Breakpoints: 960px (hero, section heads stack), 760px (nav hidden, margins), 600px, 480px.
- Section padding: clamp(72px, 9vw, 128px).
- Radii: 10 / 16 / 24px; buttons 14px, min-height 56px; pills 999px.
- Header: sticky, 68px, white 96% with blur, 1px bottom line; logo centered 30px tall.
- Hero: gallery columns 1–7 (sticky, 84px thumbs column), buy box columns 8–12 (sticky, top 92px).

## Sections (order)
1. Announcement bar (deep) · 2. Header · 3. Hero (gallery + buy box: rating, title, lede, price, timer, 3 checks, shade picker, bundle tiers with per-unit shade+size picks, error, button, delivery lines)
4. "One layer instead of three" bento (big 1–6, wide 7–12 16:7, two halves 1:1; tiles 4:3)
5. Before/after slider 4:3 (1:1 on phones)
6. Shade finder (nude-ground bg): 1:1 stage + 3 options + button
7. Size guide: cm/in toggle table + "On the label" care card
8. Reviews rail (300px cards) · 9. FAQ (nude-ground) · 10. Final CTA (plum) · 11. Footer (deep) · 12. Mobile sticky bar (≤ 960px)

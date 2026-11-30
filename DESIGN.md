# Design System: Rey Florist Cianjur (Editorial Redesign v2)

## 1. Visual Theme & Atmosphere
Dial: ENERGY 3 / RHYTHM 3 / MOTION 2

**Primary Direction: Premium Botanical Editorial.**
An art-directed independent floral house in Cianjur combining Gardenia's sculptural sage editorial compositions, FLO's effortless e-commerce product clarity, and FLOWER's confident oversized serif typography. Photography is treated as a primary architectural material rather than content boxed inside generic rounded UI cards.

## 2. Color Palette & Roles
- **Deep Sage** (`#3A4D39`) - Editorial hero canvas, campaign feature band, final brand statement, primary active accents.
- **Deep Forest Base** (`#263425`) - Restrained luxury footer surface continuing seamlessly from the final statement.
- **Warm Cream** (`#FAF8F5`) - Dominant editorial page canvas and shop background.
- **Soft Sage** (`#ECEFE9`) - Subtle alternating editorial canvas (Best Sellers & Store Location).
- **Charcoal Ink** (`#1E241E`) - High-contrast editorial typography on light surfaces and Terracotta buttons (`5.07:1` AA).
- **Warm Terracotta** (`#D97757`, hover `#E28769`) - Selective focal accent reserved strictly for primary conversion CTAs and minimal editorial emphasis.
- **Botanical Muted** (`#5C6458` body-safe AA >= `5.7:1` on cream/white; `#DCE3D7` AA >= `6.9:1` on deep sage; `#777D73` icons/decorative strokes).
- **Architectural Hairline** (`#E5E6DF`) - 1px horizontal and vertical structural rules replacing boxed UI cards.

## 3. Typography Rules
- **Display & Editorial Serif:** `Playfair Display` (roman + italic contrast) - Hero display up to `98px` (`clamp(2.65rem, 6.4vw, 6.1rem)`), Section headings (`clamp(2rem, 4.2vw, 3.75rem)`), tight tracking (`-0.025em`), intentional line breaks.
- **Interface & Commercial Sans:** `Plus Jakarta Sans` - Navigation, catalog metadata, `tabular-nums` Rupiah prices, forms, and buttons (`14px` to `17px`).
- **Editorial Folio Microcopy:** `11px`–`12px` uppercase tracked captions (`0.16em`) for specimen indexes (`Fig. 01`, `01`, `Cianjur`).

## 4. Surfaces, Shapes & Photography
- **No Glassmorphism:** Zero `backdrop-blur` pills or frosted cards. Editorial adaptive header transitions seamlessly from transparent Deep Sage on hero to solid Warm Cream on scroll.
- **Liberated Photography:** Sharp architectural image frames (`rounded-none` / `rounded-[2px]`) mixed intentionally with sculptural organic arches (`rounded-t-full`) and circular vignettes (`rounded-full`) for botanical variety.
- **Minimal UI Radii:** Subtle `6px`–`8px` radius on buttons and form inputs; `16px` radius on modal/drawer overlays.
- **Unboxed Product Presentation:** `4:5` aspect-ratio product photography sits directly on canvas with clean typographic metadata below (no thick card borders or drop shadows).

## 5. Motion Philosophy
- GPU-composited `transform` and `opacity` exclusively; wrapped in `<MotionConfig reducedMotion="user">`.
- Restrained scroll-linked parallax (`useScroll` + `useTransform`) disabled automatically when `useReducedMotion()` is active.
- Shared `layoutId` underline transitions on navigation and shop category tabs.
- Spring-driven Cart Drawer and Botanical-ease Customizer Modal via `AnimatePresence`.

## 6. Content Integrity & Anti-Slop
- Zero fabricated stats, zero fake testimonials, zero invented official prices or business hours.
- Sample pricing and illustrative photography are transparently labeled until confirmed by Rey Florist Cianjur admin (`6281910001701`).
- Zero em dashes (`—`) anywhere in user-facing copy.

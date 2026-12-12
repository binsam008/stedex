---
name: "STEDEX Logistics LLP"
description: "Moving Logistics Forward — bright, daylight-driven global logistics design system."
colors:
  pure-white: "#FFFFFF"
  powder-ice: "#B0D8EB"
  signal-racing-orange: "#FF641C"
  signal-orange-hover: "#E85512"
  deep-harbor-navy: "#172B3A"
  brand-mark-navy: "#0B285A"
  frost-blue: "#F2F8FC"
  slate-mist: "#F5F7F9"
  muted-harbor: "#687783"
typography:
  display:
    fontFamily: "Poppins, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, sans-serif"
    fontSize: "3.875rem"
    fontWeight: 700
    lineHeight: 1.06
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "Poppins, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, sans-serif"
    fontSize: "2.25rem"
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Poppins, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 700
    lineHeight: 1.3
    letterSpacing: "-0.01em"
  body:
    fontFamily: "Poppins, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.625
    letterSpacing: "0em"
  label:
    fontFamily: "Poppins, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 600
    lineHeight: 1.35
    letterSpacing: "0.18em"
rounded:
  sm: "8px"
  md: "12px"
  lg: "16px"
  xl: "24px"
  pill: "9999px"
spacing:
  xs: "8px"
  sm: "16px"
  md: "24px"
  lg: "48px"
  xl: "80px"
  2xl: "96px"
components:
  button-primary:
    backgroundColor: "{colors.signal-racing-orange}"
    textColor: "{colors.pure-white}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "14px 28px"
  button-primary-hover:
    backgroundColor: "{colors.signal-orange-hover}"
  button-secondary:
    backgroundColor: "{colors.pure-white}"
    textColor: "{colors.deep-harbor-navy}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "14px 28px"
  button-secondary-hover:
    textColor: "{colors.signal-racing-orange}"
  glass-card:
    backgroundColor: "{colors.pure-white}"
    textColor: "{colors.deep-harbor-navy}"
    rounded: "{rounded.lg}"
    padding: "24px"
  input-field:
    backgroundColor: "{colors.frost-blue}"
    textColor: "{colors.deep-harbor-navy}"
    typography: "{typography.body}"
    rounded: "{rounded.md}"
    padding: "12px 16px"
  nav-bar-scrolled:
    backgroundColor: "{colors.pure-white}"
    textColor: "{colors.deep-harbor-navy}"
    padding: "12px 32px"
---

# Design System: STEDEX Logistics LLP

## Overview

**Creative North Star: "The Glass Corridor"**

STEDEX Logistics LLP is presented as an open, daylight-bright international logistics corridor built on clarity, operational precision, and calm authority. Pure white surfaces carry the entire experience, cooled by restrained washes of powder blue and punctuated by disciplined racing-orange directional signals that draw the eye straight toward service exploration and quotation actions.

Every surface stays purposefully still and scannable: real logistics photography sits unencumbered inside crisp frames without scroll-driven truck tracks, parallax image motion, or looping SVG animations. Frosted glass panels create subtle architectural depth for cards, navigation, and interactive controls while preserving high contrast and effortless readability across global enterprise evaluations.

**Key Characteristics:**
- Daylight-dominant Pure White canvas paired with cool Powder Ice atmospheric washes
- Layered frosted glassmorphism with crisp hairline borders and soft ambient depth
- Single-family geometric Poppins typography anchored by wide-tracked uppercase eyebrow labels
- Calm, static photography and direct interactive flows from capabilities into quotation intake

## Colors

The palette establishes bright international trust through pure white dominance, powder-blue atmospheric identity, and tightly rationed racing-orange interactive energy.

### Primary
- **Pure White** (`#FFFFFF`): Dominant canvas across page sections, primary cards, secondary button surfaces, and navigation backdrops.
- **Powder Ice** (`#B0D8EB`): Secondary atmospheric tint used for subtle gradient stops, radial mesh washes, delicate hairline borders, and icon framing.

### Secondary
- **Signal Racing Orange** (`#FF641C`): Reserved exclusively for primary CTAs, active navigation indicators, status dots, eyebrow accents, and focus states (`#E85512` on hover).
- **Deep Harbor Navy** (`#172B3A`): High-contrast primary typography, active tab fills, icon containers, and the footer anchor surface.
- **Brand Mark Navy** (`#0B285A`): Dedicated exclusively to the official interlocking `"S"` logo mark and light-background wordmark lockup.

### Neutral
- **Frost Blue** (`#F2F8FC`): Soft tinted section bands, subtle radial mesh stops, and resting form input surfaces.
- **Slate Mist** (`#F5F7F9`): Secondary resting button states and quiet hover backgrounds.
- **Muted Harbor** (`#687783`): Supporting body copy, captions, breadcrumb paths, and metadata labels.

### Named Rules
**The Daylight Dominance Rule.** Pure White (`#FFFFFF`) and Frost Blue (`#F2F8FC`) must account for the clear majority of every viewport; never flood full pages or large hero sections in Signal Racing Orange (`#FF641C`) or dark navy outside the footer.
**The Signal Discipline Rule.** Signal Racing Orange (`#FF641C`) is strictly a navigational and conversion signal—use it for primary action pills, active indicators, and small directional markers rather than decorative large blocks.

## Typography

**Display / Body / Label-Mono Fonts:** `Poppins, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif` powers every role across the site, delivering friendly geometric precision for enterprise freight and supply chain content.

### Hierarchy
- **Display** (`700`, `62px` / `3.875rem` on desktop, `1.06` line-height, `-0.025em` tracking): Reserved for the Home Hero headline (`Moving Logistics Forward.`).
- **Headline** (`700`, `36px` / `2.25rem` on `sm`+, `1.15` line-height, `-0.02em` tracking): Section titles and subpage `PageHero` headings.
- **Title** (`700`, `20px` / `1.25rem`, `1.3` line-height, `-0.01em` tracking): Service card titles, process milestone headings, and panel headers.
- **Body** (`400`, `16px` / `1rem`, `1.625` line-height, `0em` tracking): Long-form descriptions, benefit lists, FAQ answers, and form inputs.
- **Label** (`600`, `12px` / `0.75rem`, `1.35` line-height, `0.18em` tracking): Uppercase section eyebrows, form field labels, and navigation metadata.

## Layout

Content aligns inside a centered `1280px` max-width container (`max-w-7xl`) with responsive horizontal gutters (`16px` mobile, `24px` tablet, `32px` desktop) and generous vertical section breathing room (`80px`–`96px`). Grids adapt cleanly from single-column stacks on mobile (`< 640px`) through 2-column splits at `768px` (`md`) to 3-column and 4-column feature grids or 12-column asymmetric splits at `1024px` (`lg`).

## Elevation & Depth

Depth is expressed through layered frosted glass panels and subtle ambient shadows rather than heavy drop shadows or dark outlines.

- **Subtle Glass (`glass-card`)**: Translucent white (`rgba(255, 255, 255, 0.78)`) with `16px` backdrop blur, a `1px` Powder Ice border (`rgba(176, 216, 235, 0.45)`), a crisp `1px` inset top white highlight, and a soft ambient shadow (`0 12px 32px -12px rgba(23, 43, 58, 0.08)`).
- **Strong Glass (`glass-card-strong`)**: Higher-opacity frosted white (`rgba(255, 255, 255, 0.88)`) with `22px` backdrop blur for primary focal containers such as the Network Explorer panel, CTA container, Contact enquiry card, and active FAQ items (`0 24px 56px -18px rgba(23, 43, 58, 0.12)`).
- **Sticky Navigation Glass (`glass-nav`)**: Frosted translucent header (`rgba(255, 255, 255, 0.86)`) with `20px` backdrop blur once the page scrolls past `24px`.

**The Calm Canvas Rule.** Depth comes from translucency and soft ambient shadows over light mesh washes—avoid stacked heavy drop shadows, neon glows, or floating overlapping badges over photography.

## Shapes

The system balances crisp architectural framing with approachable pill actions:

- **Pill Controls (`9999px` radius)**: Primary and secondary action buttons (`Explore Our Services`, `Get a Quote`, `Submit Enquiry`) use full pill curvature for immediate click recognition.
- **Standard Cards & Inputs (`12px`–`16px` radius)**: Form controls, icon wells, and tab pills use medium corners (`12px`), while service cards, process steps, and FAQ panels use large soft corners (`16px`).
- **Showcase Containers (`24px` radius)**: Outer photography frames, hero showcase containers, CTA wrappers, and Contact panels use generous `24px` curvature paired with `10px` inner padding and `16px` inner image corners.

## Components

- **Primary Button**: Pill-shaped (`9999px` radius) Signal Racing Orange (`#FF641C`) fill with Pure White label, `14px 28px` padding (compact `10px 20px` in navbar), shifting to `#E85512` on hover with a focused orange focus ring (`2px`).
- **Secondary Button**: Pill-shaped Pure White fill with subtle Deep Harbor Navy border (`1px solid rgba(23, 43, 58, 0.15)`), `14px 28px` padding, transitioning border and text to Signal Racing Orange (`#FF641C`) on hover.
- **Sticky Frosted Navigation Bar**: Transparent over the top `24px` of scroll, smoothly transitioning to frosted white (`glass-nav`) with `12px` vertical padding, official STEDEX Logistics LLP vector lockup (`Logo`), animated orange active underline (`2.5px`), and responsive mobile drawer.
- **Service & Process Cards**: Frosted glass containers (`16px` radius, `24px`–`28px` padding) pairing a `44px`–`48px` Frost Blue icon badge (`#F2F8FC`), zero-padded numerical index (`01`–`06`), bold title, concise copy, and directional action link.
- **Interactive Network Explorer**: Tabbed frosted-glass panel (`Global Trade Lanes`, `Express Line-Haul`, `Metro & Last-Mile`) switching live lane specs and pre-filling `/contact#quote` query parameters.
- **Enquiry Form & Inputs**: Clean `12px`-radius fields on soft Frost Blue (`#F2F8FC`) shifting to Pure White with a Signal Racing Orange border and soft focus halo on focus, inline validation messages, and disabled loading spinner state.
- **Interactive FAQ Accordion**: Searchable list of `16px`-radius frosted panels with `28px` numbered square badges, smooth height/opacity transitions, and `32px` Plus/Minus toggle icons.

## Do's and Don'ts

### Do:
- **Do** keep Pure White (`#FFFFFF`) and Frost Blue (`#F2F8FC`) as the dominant visual surfaces across every page.
- **Do** reserve Signal Racing Orange (`#FF641C`) strictly for primary CTAs, active navigation indicators, status dots, and key interactive controls.
- **Do** render all photography (`hero-highway.jpg`, `warehouse-hub.jpg`, `hero-truck.jpg`, `last-mile-delivery.jpg`) calmly and statically without parallax or looping SVG animations.
- **Do** preserve `prefers-reduced-motion` support and clean, non-fabricated placeholder handling until official company metrics and contact details are confirmed.

### Don't:
- **Don't** add scroll-driven truck routes, animated SVG dashes, or parallax motion inside image columns.
- **Don't** turn full sections dark (other than the Deep Harbor Navy `#172B3A` footer) or flood backgrounds with orange.
- **Don't** use domestic-only or `"Pan-India"` terminology in UI copy; maintain global logistics and international trade-lane positioning with Bangalore, Karnataka, India as headquarters.
- **Don't** float stat cards or decorative icon badges awkwardly over photographic edges.

---
name: Webora
colors:
  surface: '#f9f9fb'
  surface-dim: '#d9dadc'
  surface-bright: '#f9f9fb'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f3f3f5'
  surface-container: '#eeeef0'
  surface-container-high: '#e8e8ea'
  surface-container-highest: '#e2e2e4'
  on-surface: '#1a1c1d'
  on-surface-variant: '#414753'
  inverse-surface: '#2f3132'
  inverse-on-surface: '#f0f0f2'
  outline: '#717785'
  outline-variant: '#c1c6d6'
  surface-tint: '#005cbb'
  primary: '#0059b5'
  on-primary: '#ffffff'
  primary-container: '#0071e3'
  on-primary-container: '#fcfbff'
  inverse-primary: '#abc7ff'
  secondary: '#5e5e63'
  on-secondary: '#ffffff'
  secondary-container: '#e0dfe4'
  on-secondary-container: '#626267'
  tertiary: '#9b3f00'
  on-tertiary: '#ffffff'
  tertiary-container: '#c25100'
  on-tertiary-container: '#fffaf9'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#d7e2ff'
  primary-fixed-dim: '#abc7ff'
  on-primary-fixed: '#001b3f'
  on-primary-fixed-variant: '#00458f'
  secondary-fixed: '#e3e2e7'
  secondary-fixed-dim: '#c7c6cb'
  on-secondary-fixed: '#1a1b1f'
  on-secondary-fixed-variant: '#46464b'
  tertiary-fixed: '#ffdbcb'
  tertiary-fixed-dim: '#ffb693'
  on-tertiary-fixed: '#341000'
  on-tertiary-fixed-variant: '#7a3000'
  background: '#f9f9fb'
  on-background: '#1a1c1d'
  surface-variant: '#e2e2e4'
typography:
  display-hero:
    fontFamily: Inter
    fontSize: 56px
    fontWeight: '600'
    lineHeight: 64px
    letterSpacing: -0.03em
  display-hero-mobile:
    fontFamily: Inter
    fontSize: 36px
    fontWeight: '600'
    lineHeight: 44px
    letterSpacing: -0.025em
  headline-lg:
    fontFamily: Inter
    fontSize: 40px
    fontWeight: '600'
    lineHeight: 48px
    letterSpacing: -0.025em
  headline-lg-mobile:
    fontFamily: Inter
    fontSize: 28px
    fontWeight: '600'
    lineHeight: 36px
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
    letterSpacing: -0.015em
  headline-sm:
    fontFamily: Inter
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 28px
    letterSpacing: -0.01em
  body-lg:
    fontFamily: Inter
    fontSize: 17px
    fontWeight: '400'
    lineHeight: 26px
    letterSpacing: -0.005em
  body-md:
    fontFamily: Inter
    fontSize: 15px
    fontWeight: '400'
    lineHeight: 22px
    letterSpacing: -0.002em
  body-sm:
    fontFamily: Inter
    fontSize: 13px
    fontWeight: '400'
    lineHeight: 18px
    letterSpacing: 0em
  label-md:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
    letterSpacing: 0.01em
  label-caps:
    fontFamily: Inter
    fontSize: 11px
    fontWeight: '600'
    lineHeight: 14px
    letterSpacing: 0.06em
rounded:
  sm: 0.5rem
  DEFAULT: 1rem
  md: 1.5rem
  lg: 2rem
  xl: 3rem
  full: 9999px
spacing:
  gutter: 1.25rem
  gutter-desktop: 2rem
  margin: 1.25rem
  margin-desktop: 3rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 1.5rem
  space-xl: 2.5rem
---

## Brand & Style

This design system embraces an ultra-refined, editorial-grade tech aesthetic inspired by modern Cupertino hardware and interface philosophy. It balances razor-sharp utility with quiet, human-centered luxury. Built for a global internet discovery engine, the interface must fade entirely into the background, allowing user exploration, content synthesis, and high-density indexing to feel weightless and serene.

### Emotional Directives
- **Clarity over Decoration:** Every line, fill, and gap serves an orientation or hierarchy purpose. Pure signal, zero noise.
- **Tactile Fluidity:** Interactions feel spring-loaded, physics-grounded, and effortlessly responsive.
- **Architectural Calm:** Generous canvas margins and rhythmic vertical cadence evoke the feel of high-end industrial design manuals and premium hardware unboxings.

### Visual Style
A blend of **Refined Modernism** and **Subtle Glassmorphism**. Surfaces utilize pure and warm off-white canvases (`#FFFFFF`, `#F5F5F7`), contrasted against deep obsidian typography (`#1D1D1F`), hair-thin structural dividers, soft frosted navigation elements, and a pinpoint cobalt signature for direct focal hits.

## Colors

The palette revolves around tonal control rather than chromatic saturation. Light is used to sculpt spatial planes, punctuated only by a disciplined, intelligent electric cobalt for interactive focus and actionable states.

### Key Roles
- **Primary (`#0071E3`):** Reserved strictly for high-value interactive anchors, active tabs, primary call-to-actions, and focused states.
- **Secondary (`#86868B`):** Supporting metadata, timestamp stamps, keyboard shortcut badges, and subtle icons.
- **Neutral Surface Hierarchy:**
  - Base Ground: `#F5F5F7` (Apple signature canvas neutral)
  - Card & Container Surface: `#FFFFFF` (pure ambient reflection)
  - Secondary Container / Well: `#FBFBFD`
  - Subtle Dividing Hairline: `#E5E5EA`
- **Text & Contrast:**
  - High Emphasis: `#1D1D1F` (deep obsidian, avoiding harsh `#000000`)
  - Medium Emphasis: `#424245`
  - Low Emphasis / Disabled: `#A1A1A6`

## Typography

The typographic architecture relies on `Inter` tuned specifically with optical tracking compensation and strict proportional metrics to evoke native human-interface typographic rhythm.

### Typographic Principles
- **Optical Kerning Balance:** Negative letter tracking scales progressively as size increases: large headlines carry tighter tracking (`-0.025em` to `-0.03em`) for a solid, sculpted presence, while small metadata labels carry positive tracking (`+0.01em` to `+0.06em`) for crystalline readability at minute sizes.
- **Standard Scale Alignment:** Base text defaults to `15px` (`body-md`) and `17px` (`body-lg`), directly echoing native application reading standards.
- **Hierarchy Differentiation:** Primary categorization relies heavily on `label-caps` rendered in uppercase with `0.06em` tracking alongside `headline-sm` headers to create clear structural boundaries.

## Layout & Spacing

The layout operates on a dynamic 12-column responsive fluid grid pinned to a maximum content width of `1280px` for discovery feeds and `1440px` for immersive dashboards.

### Responsive Breakpoints
- **Mobile (< 768px):** 4-column layout, `margin: 1.25rem`, `gutter: 1rem`. Bottom-anchored search bars and floating action trays.
- **Tablet (768px – 1024px):** 8-column layout, `margin: 2rem`, `gutter: 1.5rem`.
- **Desktop (> 1024px):** 12-column layout, `margin: 3rem` (clamped to max container width), `gutter: 2rem`.

### Spatial Rhythm Rules
Component groupings follow an 8-point base unit grid:
- Direct item pairings (icon to text, title to subtitle) use `space-xs` (4px) or `space-sm` (8px).
- Internal card padding scales strictly between `space-md` (16px) on compact widgets to `space-xl` (40px) on discovery hero surfaces.
- Sections are cleanly segmented using open whitespace rather than heavy dividing lines whenever possible.

## Elevation & Depth

Spatial layering in this design system avoids murky, heavy dropshadows. Depth is articulated through precision hairline borders, diffused ambient occlusion, and translucent backdrop blurring.

### Surface Tiers
1. **Base Tier (Level 0):** Background canvas `#F5F5F7` or pure `#FFFFFF`.
2. **Elevated Cards (Level 1):** Solid `#FFFFFF` surface enclosed by a fine hairline outline (`1px solid #E5E5EA`) and supported by an ultra-diffused shadow: `box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04)`.
3. **Floating Overlays & Modals (Level 2):** Discovery command bars, floating filters, and flyout navigation draw on `0 12px 32px rgba(0, 0, 0, 0.08), 0 2px 6px rgba(0, 0, 0, 0.03)`.
4. **Frosted Translucency (HUD & Glass Elements):** Surfaces use `background: rgba(255, 255, 255, 0.72)` paired with `backdrop-filter: blur(20px) saturate(180%)` and a subtle inner ambient border `1px solid rgba(255, 255, 255, 0.4)`.

## Shapes

The shape hierarchy is continuous, friendly, and smooth, mimicking high-precision rounded physical hardware surfaces (squircle-like profiles).

### Corner Curvature Rules
- **Interactive Controls & Pills:** Buttons, filter chips, tag pills, and input fields utilize full pill geometry (`border-radius: 9999px` or standard `1rem` base token).
- **Cards & Primary Modules:** Standard cards use `rounded-lg` (equivalent to `1.5rem` / `24px` squircle smoothing).
- **Hero Windows & Discovery Canvas Modules:** Expansive containers use `rounded-xl` (equivalent to `2rem` to `2.5rem` / `32px–40px`).

## Components

### Buttons
- **Primary Button:** High-contrast pill shape. Background `#0071E3`, text `#FFFFFF`, font weight `500`. Hover state triggers smooth micro-darkening (`#0062C4`) and a scale transition (`scale(0.99)` on active press).
- **Secondary / Ghost Button:** Light neutral pill (`#FFFFFF` or `rgba(0, 0, 0, 0.04)`), hairline border `1px solid #E5E5EA`, text `#1D1D1F`. Hover transitions to `#F5F5F7`.
- **Icon Actions:** Circular 40px buttons with subtle neutral hover rings and icon glyphs rendered at 1.5px stroke weight.

### Chips & Badges
- **Discovery Filter Pills:** Full pill silhouette with height `34px`, horizontal padding `16px`. Active state uses solid `#1D1D1F` with white typography; inactive state sits on pure `#FFFFFF` with `1px solid #E5E5EA` and `#86868B` text.
- **Metric / Status Badges:** Compact pills (`height: 22px`, `padding: 0 8px`, `font-size: 11px`), softly tinted in primary cobalt at 10% opacity (`rgba(0, 113, 227, 0.08)`) with `#0071E3` text.

### Discovery Input & Global Search Command
- Large center-floating bar with frosted glass backdrop (`rgba(255, 255, 255, 0.8)` with `backdrop-filter: blur(24px)`), pill radius (`9999px`), `1px solid rgba(0, 0, 0, 0.08)`, and ambient shadow `0 12px 36px rgba(0, 0, 0, 0.07)`.
- Interactive focus ring applies a refined double-halo: `box-shadow: 0 0 0 3px rgba(0, 113, 227, 0.25)`.

### Cards & Content Surfaces
- Pure white `#FFFFFF` foundations with `20px` to `24px` corner radii.
- Bordered by delicate `1px solid #E5E5EA`.
- Hover behavior: Gentle vertical elevation transition (`translateY(-2px)`) accompanied by ambient shadow blooming (`0 8px 24px rgba(0, 0, 0, 0.06)`).

### Selection Controls (Checkboxes & Radios)
- Smooth rounded squares (`checkbox: rounded-md`) and circles (`radio: rounded-full`).
- Inactive: `#FFFFFF` fill with `1.5px solid #D1D1D6`.
- Active: Filled `#0071E3` with crisp white checkmark or center pip, accompanied by a quick spring transition.

### Lists & Activity Feeds
- Borderless list groupings resting within an elevated card well. Individual rows separated by recessed hairline dividers (`left-margin: 56px` to cleanly clear leading avatar/icon slots).
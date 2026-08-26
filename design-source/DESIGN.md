---
name: Iron & Grit
colors:
  surface: '#131313'
  surface-dim: '#131313'
  surface-bright: '#393939'
  surface-container-lowest: '#0e0e0e'
  surface-container-low: '#1c1b1b'
  surface-container: '#20201f'
  surface-container-high: '#2a2a2a'
  surface-container-highest: '#353535'
  on-surface: '#e5e2e1'
  on-surface-variant: '#e4beb4'
  inverse-surface: '#e5e2e1'
  inverse-on-surface: '#313030'
  outline: '#ab8980'
  outline-variant: '#5b4039'
  surface-tint: '#ffb5a0'
  primary: '#ffb5a0'
  on-primary: '#5f1500'
  primary-container: '#ff5722'
  on-primary-container: '#541200'
  inverse-primary: '#b02f00'
  secondary: '#c6c6c7'
  on-secondary: '#2f3131'
  secondary-container: '#454747'
  on-secondary-container: '#b4b5b5'
  tertiary: '#86cfff'
  on-tertiary: '#00344c'
  tertiary-container: '#019ad8'
  on-tertiary-container: '#002d43'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#ffdbd1'
  primary-fixed-dim: '#ffb5a0'
  on-primary-fixed: '#3b0900'
  on-primary-fixed-variant: '#862200'
  secondary-fixed: '#e2e2e2'
  secondary-fixed-dim: '#c6c6c7'
  on-secondary-fixed: '#1a1c1c'
  on-secondary-fixed-variant: '#454747'
  tertiary-fixed: '#c8e6ff'
  tertiary-fixed-dim: '#86cfff'
  on-tertiary-fixed: '#001e2e'
  on-tertiary-fixed-variant: '#004c6d'
  background: '#131313'
  on-background: '#e5e2e1'
  surface-variant: '#353535'
typography:
  display-lg:
    fontFamily: Anton
    fontSize: 120px
    fontWeight: '400'
    lineHeight: 110px
    letterSpacing: -0.02em
  headline-xl:
    fontFamily: Anton
    fontSize: 80px
    fontWeight: '400'
    lineHeight: 80px
  headline-xl-mobile:
    fontFamily: Anton
    fontSize: 48px
    fontWeight: '400'
    lineHeight: 52px
  headline-md:
    fontFamily: Anton
    fontSize: 32px
    fontWeight: '400'
    lineHeight: 36px
  body-lg:
    fontFamily: Archivo Narrow
    fontSize: 20px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Archivo Narrow
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-mono:
    fontFamily: JetBrains Mono
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
    letterSpacing: 0.1em
spacing:
  base: 8px
  gutter: 24px
  margin-mobile: 16px
  margin-desktop: 64px
  section-gap: 128px
---

## Brand & Style

The design system is built on a **High-Contrast Brutalist** aesthetic, tailored for the fitness and bodybuilding industry. It prioritizes raw energy, physical power, and an uncompromising "no-excuses" attitude. The visual language is industrial and aggressive, utilizing massive typography and a stark dark environment to evoke the atmosphere of a warehouse gym.

The style avoids soft gradients and delicate decorations in favor of:
- **Raw Typography:** Extra-bold, condensed typefaces that command attention.
- **High Contrast:** A pure black foundation that makes white and orange elements "pop" with intensity.
- **Industrial Accents:** Thin borders, mono-spaced labels, and sharp-edged containers.
- **Atmospheric Imagery:** Desaturated, high-contrast photography with warm highlights to complement the primary accent color.

## Colors

The palette is intentionally restricted to amplify impact. 

- **Background:** Pure Black (#000000) is the absolute foundation. Surfaces that need slight separation from the background use a deep Charcoal (#1A1A1A).
- **Primary (Accent):** "Forge Orange" (#FF5722) is used exclusively for primary CTAs, critical status indicators, and brand-heavy headlines. It represents heat, energy, and action.
- **Secondary:** Stark White (#FFFFFF) is used for maximum legibility in body text and secondary headlines.
- **Semantic Colors:** Use Orange for successes/active states and a desaturated dark grey (#333333) for disabled states or secondary borders.

## Typography

The typography is the core of the design system's personality. 

- **Display & Headlines:** Use **Anton**. It is a heavy, condensed sans-serif that mimics classic woodtype and industrial signage. All headlines should be **uppercase** to maintain the high-energy, authoritative tone.
- **Body Text:** Use **Archivo Narrow**. Its condensed nature maintains the industrial look while ensuring high readability for workout descriptions, blog content, and data.
- **Utility & Labels:** Use **JetBrains Mono** for technical data (reps, sets, weight, timers). The monospaced character reinforces the "machine" and "industrial" metaphor.

## Layout & Spacing

This design system utilizes a **Fixed Grid** on desktop (12 columns) and a **Fluid Grid** on mobile (4 columns).

- **Brutalist Spacing:** Use generous "Section Gaps" (128px+) to allow massive typography to breathe and create a sense of scale.
- **Gutters:** Maintain a standard 24px gutter for content blocks.
- **Alignment:** Elements should feel "locked" into the grid. Use hard edges and strictly vertical/horizontal alignments. Overlap typography over images to create depth, but keep the text-baseline snapped to the grid.

## Elevation & Depth

Standard shadows are prohibited in this design system. Depth is communicated through contrast and layering:

- **Flat Layering:** Higher hierarchy elements use a slightly lighter background (#1A1A1A) against the #000000 base.
- **Hard Borders:** Use 1px or 2px solid white or orange borders to define cards and buttons.
- **Masking:** Use heavy black-to-transparent linear gradients on images to ensure white/orange text remains legible when overlaid on busy photography.
- **Z-Index Overlaps:** Large display text can sit behind a subject in a photo but in front of the background, creating a 3D "editorial" effect without using drop shadows.

## Shapes

The shape language is **strictly geometric and sharp**. 

- **Corners:** 0px radius on all elements—buttons, cards, input fields, and containers. This reinforces the industrial, brutalist theme.
- **Lines:** Use horizontal rules (1px white or grey) to separate list items.
- **Iconography:** Icons should be stroke-based, using 2px weights with sharp corners (avoid rounded caps or joins).

## Components

### Buttons
- **Primary:** Solid Forge Orange (#FF5722) background, Black text, Uppercase Anton font. Sharp corners.
- **Secondary/Outline:** 1px Orange or White border, transparent background, White text.
- **Interaction:** On hover, the primary button should invert (White background, Black text) for a high-contrast flash effect.

### Input Fields
- Underline style or 1px border. Background should remain #000000 or #1A1A1A. 
- Labels use the Label-Mono style above the field.

### Cards
- No shadows. Use a 1px #333333 border or a solid #1A1A1A background to distinguish from the page.
- Imagery inside cards should be "Fit: Cover" with a slight desaturation or dark overlay.

### Chips/Badges
- Small, rectangular blocks with JetBrains Mono text. Use Forge Orange for "Active" or "New" states.

### Progress Bars
- High-contrast Orange fills against a Dark Grey track. No rounded ends—bars should be perfect rectangles.
---
name: Propheters Industrial Metalcore
colors:
  surface: '#121414'
  surface-dim: '#121414'
  surface-bright: '#383939'
  surface-container-lowest: '#0d0e0f'
  surface-container-low: '#1a1c1c'
  surface-container: '#1e2020'
  surface-container-high: '#292a2a'
  surface-container-highest: '#343535'
  on-surface: '#e3e2e2'
  on-surface-variant: '#c4c7c7'
  inverse-surface: '#e3e2e2'
  inverse-on-surface: '#2f3131'
  outline: '#8e9192'
  outline-variant: '#444748'
  surface-tint: '#c9c6c5'
  primary: '#c9c6c5'
  on-primary: '#313030'
  primary-container: '#0a0a0a'
  on-primary-container: '#7b7979'
  inverse-primary: '#5f5e5e'
  secondary: '#ffb3b2'
  on-secondary: '#680012'
  secondary-container: '#ff525c'
  on-secondary-container: '#5b000f'
  tertiary: '#c8c6c5'
  on-tertiary: '#313030'
  tertiary-container: '#0a0a0a'
  on-tertiary-container: '#7a7979'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#e5e2e1'
  primary-fixed-dim: '#c9c6c5'
  on-primary-fixed: '#1c1b1b'
  on-primary-fixed-variant: '#474646'
  secondary-fixed: '#ffdad8'
  secondary-fixed-dim: '#ffb3b2'
  on-secondary-fixed: '#410008'
  on-secondary-fixed-variant: '#92001e'
  tertiary-fixed: '#e5e2e1'
  tertiary-fixed-dim: '#c8c6c5'
  on-tertiary-fixed: '#1c1b1b'
  on-tertiary-fixed-variant: '#474746'
  background: '#121414'
  on-background: '#e3e2e2'
  surface-variant: '#343535'
typography:
  display-lg:
    fontFamily: Bebas Neue
    fontSize: 96px
    fontWeight: '400'
    lineHeight: 90%
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: Bebas Neue
    fontSize: 56px
    fontWeight: '400'
    lineHeight: 90%
  headline-lg:
    fontFamily: Bebas Neue
    fontSize: 48px
    fontWeight: '400'
    lineHeight: 100%
    letterSpacing: 0.05em
  headline-md:
    fontFamily: Bebas Neue
    fontSize: 32px
    fontWeight: '400'
    lineHeight: 110%
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 160%
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 160%
  label-mono:
    fontFamily: JetBrains Mono
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 100%
    letterSpacing: 0.1em
spacing:
  unit: 8px
  container-max: 1440px
  gutter: 24px
  margin-mobile: 16px
  margin-desktop: 64px
  section-gap: 128px
---

## Brand & Style
The brand personality is aggressive, visceral, and unapologetically powerful. It targets a modern metalcore audience that appreciates cinematic production values and technical precision. The UI must evoke a sense of controlled chaos—merging the raw energy of live performance with the cold, calculated aesthetic of industrial machinery.

The design style is **High-Contrast / Industrial Minimalism**. It utilizes a dark, monochromatic base to allow high-quality band photography and kinetic typography to command attention. Visual interest is generated through "glitch" motifs, subtle grain textures, and sharp, razor-thin dividers that reference architectural blueprints and digital distortion.

## Colors
The palette is rooted in deep obsidian and charcoal to create a "void" effect, ensuring the band's imagery pops. 

- **Primary (#0A0A0A):** The foundation. Used for main backgrounds to create a cinematic, infinite depth.
- **Secondary (#FF003C):** "Electric Crimson." Used sparingly for high-impact calls to action, active states, and critical highlights. It represents the "blood in the machine."
- **Tertiary (#1A1A1A):** Used for structural elements like cards, section containers, and input fields to provide subtle separation from the primary background.
- **Neutral (#A0A0A0):** A cold gray for secondary text and icons, ensuring hierarchy without competing with the crimson accent.

## Typography
Typography is a primary visual driver in this design system. 

- **Headlines:** Uses **Bebas Neue**. It provides the "loud," vertical impact required for track titles and tour dates. Headlines should often use slight negative letter-spacing in large sizes to feel more compact and aggressive.
- **Body:** Uses **Inter**. This provides a clean, neutral counter-balance to the expressive headlines, ensuring lyrics and news posts remain highly legible.
- **Technical/Labels:** Uses **JetBrains Mono**. This font is used for metadata (e.g., timestamps, technical specs, merch sizes) to reinforce the industrial, "programmed" aesthetic.

## Layout & Spacing
The layout follows a **Fixed Grid** model for desktop to maintain a cinematic frame, switching to a fluid model for mobile.

- **Grid:** A 12-column grid with generous 64px outer margins on desktop to create a "letterboxed" feel.
- **Rhythm:** Spacing is strictly mathematical, based on 8px increments. Large vertical gaps (128px+) between sections are encouraged to allow the photography to breathe and create a sense of scale.
- **Mobile:** Margins reduce to 16px. Components like tour dates and merch grids reflow from multi-column to single-stack.

## Elevation & Depth
This design system avoids traditional soft shadows and "friendly" depth. 

- **Tonal Layering:** Depth is achieved through surface color variance. The base is `#0A0A0A`, while elevated components (cards, modals) use `#1A1A1A`.
- **Hard Outlines:** Instead of shadows, use 1px solid borders in `#333333` for containers.
- **Glitch Overlays:** Use semi-transparent scanline textures or noise overlays on top of images to create a sense of "processed" digital depth.
- **Backdrop Blurs:** When modals appear, use a high-intensity blur on the background to maintain focus on the content without losing the "dark" atmosphere.

## Shapes
The shape language is strictly **Sharp (0px)**. No rounded corners are permitted. This reinforces the industrial, aggressive nature of the brand. Rectangles should feel like cut sheets of metal. Use 45-degree clipped corners (dog-ears) for decorative elements or special buttons to emphasize a military/industrial vibe.

## Components
- **Buttons:** Primary buttons are solid Electric Crimson (#FF003C) with black text. On hover, they should "glitch" (a rapid 1px horizontal shift) or invert colors.
- **Cards:** Merch and News cards use the #1A1A1A background with 0px radius. Use high-contrast photography that fills the top half of the card.
- **Inputs:** Text fields are dark with a 1px bottom border only. On focus, the border turns Electric Crimson. Labels use the `label-mono` typography style.
- **Tour List:** A critical component. Use a list-view with large `headline-md` dates. Each row should have a subtle hover effect that highlights the row in a very dark red or gray.
- **Chips/Tags:** Used for "Sold Out" or "New" status. These should look like industrial serial tags—black background, white mono text, and a thin white border.
- **Media Player:** A persistent bottom bar in `#0A0A0A`. Use minimal icons and a single Electric Crimson line for the progress bar.
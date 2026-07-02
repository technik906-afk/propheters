# Propheters Website - Design Specification & PRD

## 1. Project Overview
A mobile-first industrial metalcore band website for **Propheters**. The design is aggressive, dark, and high-energy, utilizing official band photography and branding.

## 2. Visual Identity (Design System)
- **Primary Style**: Industrial, Metalcore, Gritty, Dark.
- **Color Palette**:
  - Background: `#121414` (Deep Matte Black)
  - Accent: `#FF4D5A` (Electric Crimson/Coral) - used for CTAs and highlights.
  - Surface Containers: Dark grays (`#1A1C1C`, `#0D0E0F`) for depth.
- **Typography**:
  - Headings: `Bebas Neue` (uppercase, bold, impactful).
  - Body/Labels: Monospaced or clean sans-serif for a technical/digital feel.
- **Components**:
  - Rounded corners: Minimal to none (Industrial look).
  - Borders: Thin, low-contrast (`border-outline-variant`).

## 3. Screen Structure (Mobile)
Based on `{{DATA:SCREEN:SCREEN_16}}`:

### Header
- Sticky top bar with menu icon, centered band logo symbol, and shopping cart icon.

### Hero Section
- High-impact live performance background (`{{DATA:IMAGE:IMAGE_9}}`).
- Central Branding: "PROPHETERS - ARCHITECTS OF CHAOS".
- Primary CTA: "LISTEN NOW" (Crimson background).

### Music/Release Section ("Latest Manifestation")
- Release Title: "VOIDWALKER".
- Album Art: `{{DATA:IMAGE:IMAGE_5}}`.
- Tracklist: Numbered list with play icons and durations.
- Streaming Links: Spotify, Apple Music, etc.

### Tour Section ("World Disruption 2024")
- Clean list of dates (Date, City, Venue).
- CTA: "TICKETS" or "SOLD OUT" status.
- Link: "VIEW ALL DATES".

### Merch Section ("Artifacts")
- Grid layout showing official products.
- Items: "Voidwalker Tee" (`{{DATA:IMAGE:IMAGE_4}}`), "Chaos Hoodie" (`{{DATA:IMAGE:IMAGE_7}}`).
- Pricing and "ADD TO CART" buttons.

### Footer/About Section ("The Mission")
- Mission Statement: High-fidelity copy about technical precision and primal aggression.
- Social/External Links: Web, Share, RSS icons.
- Legal: Copyright 2024, Privacy, Terms, EPK.

## 4. Technical Implementation Notes
- **Framework**: Tailwind CSS (recommended for style consistency).
- **Assets**: Use the provided `{{DATA:IMAGE:...}}` placeholders for official band photos.
- **Interactions**:
  - Smooth scroll for navigation.
  - Hover/Active states for crimson buttons.
  - Sticky bottom navigation bar for quick access (Home, Music, Tour, Store).

## 5. Assets Reference
- Hero: `{{DATA:IMAGE:IMAGE_9}}`
- Album Art: `{{DATA:IMAGE:IMAGE_5}}`
- Merch 1: `{{DATA:IMAGE:IMAGE_4}}`
- Merch 2: `{{DATA:IMAGE:IMAGE_7}}`
- Logo Symbol: `{{DATA:IMAGE:IMAGE_13}}`
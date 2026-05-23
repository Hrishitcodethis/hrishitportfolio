---
name: Kinetic Precision
colors:
  surface: '#0f131d'
  surface-dim: '#0f131d'
  surface-bright: '#353944'
  surface-container-lowest: '#0a0e18'
  surface-container-low: '#171b26'
  surface-container: '#1c1f2a'
  surface-container-high: '#262a35'
  surface-container-highest: '#313540'
  on-surface: '#dfe2f1'
  on-surface-variant: '#c2c6d6'
  inverse-surface: '#dfe2f1'
  inverse-on-surface: '#2c303b'
  outline: '#8c909f'
  outline-variant: '#424754'
  surface-tint: '#adc6ff'
  primary: '#adc6ff'
  on-primary: '#002e6a'
  primary-container: '#4d8eff'
  on-primary-container: '#00285d'
  inverse-primary: '#005ac2'
  secondary: '#ddb7ff'
  on-secondary: '#490080'
  secondary-container: '#6f00be'
  on-secondary-container: '#d6a9ff'
  tertiary: '#c0c6db'
  on-tertiary: '#293040'
  tertiary-container: '#8a90a4'
  on-tertiary-container: '#232a39'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#d8e2ff'
  primary-fixed-dim: '#adc6ff'
  on-primary-fixed: '#001a42'
  on-primary-fixed-variant: '#004395'
  secondary-fixed: '#f0dbff'
  secondary-fixed-dim: '#ddb7ff'
  on-secondary-fixed: '#2c0051'
  on-secondary-fixed-variant: '#6900b3'
  tertiary-fixed: '#dce2f7'
  tertiary-fixed-dim: '#c0c6db'
  on-tertiary-fixed: '#141b2b'
  on-tertiary-fixed-variant: '#404758'
  background: '#0f131d'
  on-background: '#dfe2f1'
  surface-variant: '#313540'
typography:
  display-lg:
    fontFamily: Geist
    fontSize: 64px
    fontWeight: '700'
    lineHeight: 72px
    letterSpacing: -0.04em
  display-lg-mobile:
    fontFamily: Geist
    fontSize: 40px
    fontWeight: '700'
    lineHeight: 48px
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Geist
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
    letterSpacing: -0.02em
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
    letterSpacing: 0em
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
    letterSpacing: 0em
  label-mono:
    fontFamily: JetBrains Mono
    fontSize: 14px
    fontWeight: '500'
    lineHeight: 20px
    letterSpacing: 0.02em
  label-caps:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '700'
    lineHeight: 16px
    letterSpacing: 0.1em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  unit: 4px
  container-max: 1200px
  gutter: 24px
  margin-mobile: 20px
  margin-desktop: 64px
  section-gap: 128px
---

## Brand & Style

The design system is engineered for a premium technical portfolio that balances high-end aesthetics with developer-centric precision. The target audience includes engineering leaders, design-forward founders, and technical recruiters who value speed, clarity, and attention to detail.

The visual style is **Modern Minimalism with Technical Accents**. It utilizes a deep, monochromatic foundation punctuated by high-energy gradients to signify interactivity and innovation. The emotional response should be one of "effortless power"—a fast-loading, highly responsive environment where whitespace acts as a structural element rather than a void. Subtle motion and smooth transitions are core to the brand, reinforcing the "Fast and Professional" narrative.

## Colors

This design system utilizes a "Deep Space" palette to ensure maximum contrast for technical content and code snippets.

- **Background (#0B0F19):** A rich, desaturated navy-black that provides more depth than pure black.
- **Surface/Cards (#111827):** Slightly lighter than the background to create a subtle hierarchy without needing heavy borders.
- **Accent (Electric Blue to Purple):** Used sparingly for primary actions, focus states, and highlight decorations to draw the eye to key achievements.
- **Text:** High-contrast white for headings to ensure readability, and soft gray for body text to reduce eye strain during long-form reading.

## Typography

The typography strategy leverages **Geist** for its technical, geometric precision in headings and **Inter** for its world-class legibility in body copy. 

**JetBrains Mono** is introduced as a secondary label font to emphasize the "technical" nature of the portfolio, used specifically for metadata, tags, and code blocks. Large display headings should use tighter letter spacing to create a compact, impactful look, while labels use increased tracking for clarity at small sizes.

## Layout & Spacing

This design system follows a **Fixed-Fluid Hybrid** grid. Content is capped at a max-width of 1200px to maintain line-length readability on ultra-wide monitors, while the outer margins remain fluid.

- **Vertical Rhythm:** A strict 4px base unit is used. Sections are separated by large gaps (128px) to allow the "Premium Minimalism" to breathe.
- **Grid:** Use a 12-column grid for desktop. Project cards should typically span 6 columns (2-up) or 4 columns (3-up).
- **Mobile:** Transition to a single-column layout with 20px side margins. Padding inside cards should reduce from 32px on desktop to 24px on mobile.

## Elevation & Depth

Hierarchy is established through **Tonal Layering** and **Luminous Borders**.

1.  **Base:** The background layer (#0B0F19).
2.  **Surface:** Card elements (#111827) sit slightly above the base.
3.  **Interactive:** On hover, cards should utilize a "Luminous Stroke"—a 1px semi-transparent border using the primary accent color—and a very soft, large-radius ambient shadow (0px 20px 40px rgba(0,0,0,0.4)).
4.  **Glassmorphism:** Use backdrop-blur (12px) for navigation bars and modals to maintain a sense of space and context while scrolling.

## Shapes

The shape language is refined and modern. Standard UI elements (buttons, input fields) use a 0.5rem (8px) radius. Larger containers and project cards use the `rounded-xl` (24px) setting to create a softer, more sophisticated look. This contrast between "precise" inner elements and "smooth" outer containers defines the technical-premium aesthetic.

## Components

- **Primary Button:** High-contrast gradient background with white text. Apply a subtle `scale(0.98)` on click to simulate tactile feedback.
- **Secondary Button:** Ghost style with a 1px border (#1F2937). On hover, the border color shifts to the primary accent.
- **Project Cards:** Feature a subtle inner glow (1px top-border) to simulate a light source from above. The entire card is a hit area with a smooth `translateY(-4px)` transition on hover.
- **Tech Chips:** Use a subtle background (#1F2937) with **JetBrains Mono** text. No borders, just a slight 4px radius.
- **Input Fields:** Dark background (#030712) with a focus state that highlights the border with the electric blue gradient.
- **Navigation:** Fixed at the top with a `saturate(180%) blur(20px)` glass effect and a bottom-border of 10% opacity white.
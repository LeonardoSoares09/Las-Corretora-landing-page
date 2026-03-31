# Design System Strategy: The Intelligent Guardian

## 1. Overview & Creative North Star
The design system is built upon the Creative North Star of **"The Architectural Secure."** It moves beyond the standard transactional nature of Insurtech and adopts a high-end editorial perspective. This system is defined by authoritative layouts, structural depth, and a "tech-first" elegance. 

We reject the "flat" web. Instead, we use intentional asymmetry—allowing images to break container boundaries and typography to lead the eye through high-contrast scale shifts. The layout should feel like a premium digital dossier: secure, professional, yet strikingly innovative. We leverage deep, reliable tones layered with vibrant, high-tech accents to signal both heritage and cutting-edge efficiency.

## 2. Colors: Tonal Depth over Borders
The color strategy focuses on sophisticated layering rather than structural division.

*   **Primary Palette:** `primary` (#002743) and `primary_container` (#0A3D62) act as the bedrock, providing a sense of deep-sea reliability.
*   **Action Palette:** `secondary` (#006d37) and `secondary_container` (#6bfe9c) are reserved for growth, success, and conversion moments.
*   **The "No-Line" Rule:** 1px solid borders are strictly prohibited for sectioning. Structural boundaries must be defined solely by background color shifts. For example, a section using `surface_container_low` should sit directly against a `surface` background to define its territory.
*   **Surface Hierarchy & Nesting:** Use the surface-container tiers (Lowest to Highest) to create physical depth. Treat the UI as stacked sheets of fine paper or frosted glass. A `surface_container_lowest` card should be nested within a `surface_container_low` section to create natural, soft lift.
*   **The "Glass & Gradient" Rule:** For floating modals or navigation bars, use Glassmorphism. Utilize semi-transparent versions of `surface` colors with a 20px-40px backdrop-blur. 
*   **Signature Textures:** Apply subtle linear gradients transitioning from `primary` to `primary_container` on large hero areas or primary CTAs to add a "soul" that flat hex codes cannot replicate.

## 3. Typography: Editorial Authority
The typography system uses a tri-font pairing to distinguish between "The Brand Voice," "The Data," and "The Human Element."

*   **Display & Headlines (Plus Jakarta Sans):** These are the architectural anchors. Large, bold, and airy. Use `display-lg` (3.5rem) for high-impact statements. The wide aperture of Plus Jakarta Sans conveys transparency and modernism.
*   **Titles & Body (Inter):** Inter is the workhorse. It provides maximum legibility for complex insurance policies. Use `title-lg` for section headers and `body-md` (0.875rem) for standard content to maintain a sleek, technical feel.
*   **Labels (Manrope):** Used for micro-copy and data points. Manrope’s geometric qualities complement the tech-focused illustrations.
*   **Hierarchy Note:** Always maintain a minimum 2:1 ratio between headline and body text size to ensure an editorial, high-contrast aesthetic.

## 4. Elevation & Depth: Tonal Layering
We move away from traditional shadows in favor of light and material behavior.

*   **The Layering Principle:** Depth is achieved by "stacking" surface tokens. Place a `surface_container_highest` element on a `surface` background to create a "raised" effect without a single pixel of shadow.
*   **Ambient Shadows:** Where floating is required (e.g., a primary action FAB), use extra-diffused shadows.
    *   *Shadow Color:* 8% opacity of `on_surface`.
    *   *Blur:* 32px to 64px.
    *   *Offset:* Vertical (Y) 8px, Horizontal (X) 0px.
*   **The "Ghost Border" Fallback:** If a border is required for input field clarity, use the `outline_variant` token at 20% opacity. 100% opaque borders are forbidden.
*   **Glassmorphism:** Use backdrop-blur on `surface_variant` at 60% opacity for floating navigation or cards that overlap imagery. This ensures the tech-focused illustrations "bleed through," integrating the layout into a single cohesive environment.

## 5. Components: Precision Engineering

*   **Buttons:**
    *   *Primary:* Solid `primary` background with `on_primary` text. No border. `xl` (0.75rem) roundedness.
    *   *Secondary:* `secondary_container` background with `on_secondary_container` text. Use for "Success" or "Apply" actions.
    *   *Tertiary:* No background. Text-only using `primary`. Interaction state shows a subtle `surface_container_high` fill.
*   **Input Fields:** Ghost-bordered (20% `outline_variant`) with `surface_container_lowest` fill. Labels must use `label-md` in `on_surface_variant`.
*   **Cards:** No divider lines. Separate content using `Spacing Scale 8` (2rem) or shifts between `surface_container_low` and `surface_container_highest`.
*   **Chips:** Use `sm` roundedness and `surface_container_high` backgrounds. They should appear "carved" out of the surface.
*   **Insurtech Specifics:**
    *   **Policy Progress Steppers:** Use thin `primary` lines (0.5px) and `secondary` (success green) nodes to indicate completion. 
    *   **Risk Gauges:** Utilize the `secondary_fixed` to `error` gradient spectrum to visualize risk levels with a high-tech "dashboard" feel.

## 6. Do's and Don'ts

### Do:
*   **Do** use asymmetrical layouts where images overlap section transitions.
*   **Do** use `Spacing Scale 16` and `24` to create "breathable" luxury in the layout.
*   **Do** use custom thin-line icons (1.5pt stroke) to match the "Innovative/Tech" edge.
*   **Do** ensure all text on `primary` backgrounds uses the `on_primary` color for accessibility.

### Don't:
*   **Don't** use 100% black. Use `on_surface` (#191C1E) for all "black" text to maintain tonal softness.
*   **Don't** use standard 1px borders or heavy drop shadows; they make the design feel like a template.
*   **Don't** use standard "Success Green" in isolation—always pair it with the deep `primary` to keep it grounded and professional.
*   **Don't** crowd the interface. If a screen feels "busy," increase the vertical white space using the `24` (6rem) spacing token.

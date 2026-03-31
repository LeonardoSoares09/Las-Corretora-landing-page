---
page: sinistros
---
Página de "Aviso de Sinistro e Atendimento" da Las Corretora. O foco desta página é acolher o cliente em um momento de estresse (sinistro) e transmitir tranquilidade, agilidade e apoio especializado. O tom deve ser acolhedor, rápido e de alta tecnologia/processo.

**DESIGN SYSTEM (REQUIRED):**
The design system is built upon the Creative North Star of **"The Architectural Secure."** It moves beyond the standard transactional nature of Insurtech and adopts a high-end editorial perspective. This system is defined by authoritative layouts, structural depth, and a "tech-first" elegance. We reject the "flat" web. Instead, we use intentional asymmetry—allowing images to break container boundaries and typography to lead the eye through high-contrast scale shifts. The layout should feel like a premium digital dossier: secure, professional, yet strikingly innovative. We leverage deep, reliable tones layered with vibrant, high-tech accents to signal both heritage and cutting-edge efficiency.

**Colors: Tonal Depth over Borders**
*   **Primary Palette:** `primary` (#002743) and `primary_container` (#0A3D62) act as the bedrock, providing a sense of deep-sea reliability.
*   **Action Palette:** `secondary` (#006d37) and `secondary_container` (#6bfe9c) are reserved for growth, success, and conversion moments.
*   **The "No-Line" Rule:** 1px solid borders are strictly prohibited for sectioning. Structural boundaries must be defined solely by background color shifts.
*   **Surface Hierarchy & Nesting:** Use the surface-container tiers (Lowest to Highest) to create physical depth. Treat the UI as stacked sheets of fine paper or frosted glass. A `surface_container_lowest` card should be nested within a `surface_container_low` section to create natural, soft lift.

**Typography: Editorial Authority**
*   **Display & Headlines (Plus Jakarta Sans):** These are the architectural anchors. Large, bold, and airy. Use `display-lg` (3.5rem) for high-impact statements. The wide aperture of Plus Jakarta Sans conveys transparency and modernism.
*   **Titles & Body (Inter):** Inter is the workhorse. It provides maximum legibility for complex insurance policies. Use `title-lg` for section headers and `body-md` (0.875rem) for standard content to maintain a sleek, technical feel.
*   **Labels (Manrope):** Used for micro-copy and data points. Manrope’s geometric qualities complement the tech-focused illustrations.

**Elevation & Depth: Tonal Layering**
Depth is achieved by "stacking" surface tokens. Ambient Shadows: Where floating is required (e.g., a primary action FAB), use extra-diffused shadows.

**Components: Precision Engineering**
*   **Buttons:** *Primary:* Solid `primary` background with `on_primary` text. No border. `xl` (0.75rem) roundedness. 
*   **Cards:** No divider lines. Separate content using `Spacing Scale 8`. Use `sm` roundedness and `surface_container_high` backgrounds.

**Page Structure:**
1. **Header:** Same navigation layout (Home, Seguros, Quem Somos, Sinistros, Contato).
2. **Hero Section:** A calming background (maybe solid primary or deep surface). Title: "Estamos aqui por você". Subtext: "Aconteceu um imprevisto? Nossa equipe dedicada de sinistros assumirá o controle para que você foque no que importa.".
3. **Action Cards:** Do you need to report an incident? Split into 3 large clear cards: 
   - "Acidente de Trânsito" (Reportar Auto)
   - "Sinistro Residencial/Empresarial" (Reportar Imóvel)
   - "Outros Sinistros" (Morte, Viagem, etc)
4. **Step-by-Step Process:** "Como funciona nosso amparo:"
   - 1. Aviso: Você nos informa o ocorrido online ou por telefone.
   - 2. Acolhimento: Nosso time entra em ação para gerir os documentos.
   - 3. Acompanhamento: Atualizações em tempo real até a indenização.
5. **Emergency Contacts Banner:** Red/urgency tones can be avoided, use high contrast instead. "Precisa de guincho agora? Ligue 0800-XXX".
6. **Footer:** Standard dark blue footer.

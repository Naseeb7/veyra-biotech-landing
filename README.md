# Veyra Biotechnologies

> A research-driven biotech landing page built around precision, biological systems, and the idea that meaningful discovery begins at the smallest scale.

**Live Demo:** https://veyra-biotech-landing.vercel.app/

**Repository:** https://github.com/Naseeb7/veyra-biotech-landing/

Veyra is a single-page marketing experience designed to feel more like a scientific editorial piece than a conventional SaaS landing page. The implementation combines restrained typography, biological visual language, scroll choreography, and subtle interaction to create a deliberate reading experience without sacrificing accessibility, responsiveness, or performance.

---

## Assignment

This project was built as a response to a creative frontend development assignment focused on producing a premium, animation-driven biotechnology landing page.

The implementation addresses the requested areas:

- Hero section with strong positioning, CTA, and biotech visual
- About / Innovation narrative
- Technology / Research content
- Capabilities / Services presentation
- Statistics / Impact section
- Final CTA
- Smooth scrolling and micro-interactions
- Scroll-based animation and transitions
- Interactive scientific / biotech visual elements
- Responsive desktop, tablet, and mobile layouts
- Accessibility-conscious interaction design
- Performance and asset optimization
- Reusable component architecture

The visual direction is original and uses the supplied references only as inspiration.

---

## Experience

The page is structured as a visual narrative rather than a collection of independent sections:

- **Hero** — establishes Veyra's positioning with an interactive cellular visual.
- **Research** — introduces the scientific direction and supporting visual language.
- **Innovation** — expands the narrative through scroll-driven motion.
- **Capabilities** — presents three connected capabilities through a pinned sequential reveal.
- **Impact** — transitions from capability to broader implication.
- **Final CTA** — closes the experience with a focused research call to action.

The interactions are intentionally restrained. Motion is used to guide attention and create continuity between sections rather than decorate every element.

---

## Interaction System

### Custom Cursor

The site uses a lightweight custom cursor on fine-pointer devices.

It has contextual states for:

- Default pointer
- Links
- Primary actions

The cursor updates its position directly through DOM transforms rather than React state, avoiding a component render on every pointer movement.

It automatically falls back to the native cursor for:

- Touch / coarse-pointer devices
- Devices without hover capability
- Reduced-motion users

### Floating Navigation

Desktop navigation is presented as a compact floating glass rail rather than a conventional horizontal header.

It includes:

- Veyra mark
- Research navigation
- Approach navigation
- Research CTA
- Accessibility control

On mobile, the same navigation becomes a compact expandable panel with keyboard and focus handling.

### Scroll Choreography

The page uses two complementary animation systems:

- **Framer Motion** for component-level motion and visual interaction.
- **GSAP + ScrollTrigger** for scroll-linked and pinned experiences.

The Capabilities section is the primary scroll interaction: the section header reaches the top of the viewport and remains pinned while each capability is revealed sequentially into its original position. Once the final item is revealed, normal document scrolling resumes.

The important constraint is that the final layout is unchanged. Animation reveals existing content rather than rearranging the page.

---

## Accessibility

Accessibility is treated as part of the interaction system rather than a separate overlay.

### Built-in Support

- Semantic HTML landmarks
- Structured heading hierarchy
- Keyboard navigation
- Visible focus states
- Skip-to-content navigation
- Accessible mobile navigation
- Escape-to-close behavior
- Focus restoration after mobile-menu dismissal
- Proper accessible names for controls
- Decorative artwork excluded from assistive technology where appropriate
- Responsive touch targets

### User Controls

The floating accessibility control provides:

- **Reduce motion**
- **Larger text**
- **High contrast**
- **Reset preferences**

Preferences are persisted locally and applied at the root level.

Reduced motion is propagated through the animation systems rather than simply disabling CSS transitions. When motion is disabled, animated content is rendered in its final visible state so information is never hidden behind an animation.

The custom cursor also respects the reduced-motion preference.

---

## Performance

The site is deliberately animation-heavy, so performance was treated as an implementation concern rather than something left to the browser.

Key decisions include:

- Server-rendering static page sections where possible
- Keeping client boundaries limited to interactive components
- Avoiding React state updates for high-frequency cursor movement
- Cleaning up pointer listeners and animation instances
- Disabling ambient and pointer animation on unsuitable devices
- Respecting `prefers-reduced-motion`
- Keeping inline SVG artwork lightweight
- Providing explicit image dimensions where appropriate
- Avoiding unnecessary third-party dependencies
- Limiting JavaScript execution to functionality that requires client-side behavior

### Performance Validation

The production deployment was tested with PageSpeed Insights and Lighthouse across mobile and desktop configurations.

The audits were used to validate:

- Core performance behavior
- Accessibility
- Best practices
- SEO fundamentals
- Responsive behavior
- Layout stability
- Image handling
- JavaScript execution
- Network payloads
- Mobile usability

Performance measurements can vary with device emulation, network conditions, browser version, and test run.

---

## Tech Stack

| Technology | Role |
|---|---|
| **Next.js** | Application framework and App Router |
| **React** | Component architecture |
| **TypeScript** | Type-safe implementation |
| **Tailwind CSS** | Styling and responsive layout |
| **Framer Motion** | Component-level animation |
| **GSAP / ScrollTrigger** | Scroll-linked and pinned interactions |
| **clsx / tailwind-merge** | Class composition utilities |

No additional state-management or accessibility-overlay library is used.

---

## Architecture

The project follows the Next.js App Router model.

```text
app/
├── globals.css
├── layout.tsx
├── page.tsx
├── robots.ts
└── sitemap.ts

components/
├── A11yPreferences.tsx
├── AccessibilityControls.tsx
├── Capabilities.tsx
├── CellularVisual.tsx
├── Cursor.tsx
├── FinalCta.tsx
├── Impact.tsx
├── Innovation.tsx
├── Navbar.tsx
├── Research.tsx
└── ui/
    └── Button.tsx

lib/
└── utils.ts

public/
└── brand-assets/
    ├── v-mark.svg
    └── og-image.png
```

The application keeps the root layout and static content server-rendered while isolating browser-dependent behavior—cursor interaction, navigation state, preference state, and animation systems—inside focused client components.

---

## Getting Started

### Requirements

- Node.js
- npm

### Install

```bash
npm install
```

### Development

```bash
npm run dev
```

### Production

```bash
npm run build
npm run start
```

### Verification

```bash
npm run lint
npm run build
git diff --check
```

---

## Environment

The production URL is configured through:

```env
NEXT_PUBLIC_SITE_URL=https://veyra-biotech-landing.vercel.app
```

This value is used by the SEO layer for:

- Canonical metadata
- Open Graph URL
- `robots.txt`
- `sitemap.xml`

For local or alternate deployments, update the value to the corresponding production domain.

---

## SEO

The project includes a production-oriented metadata setup using the Next.js App Router:

- Page title and description
- Title template
- Canonical URL
- `index, follow` robots directives
- Open Graph metadata
- Twitter / X metadata
- `robots.txt`
- `sitemap.xml`
- App Router favicon
- Apple touch icon

The social preview image is:

```text
public/brand-assets/og-image.png
```

The site intentionally does not include fabricated organization details or structured data for information that is not established by the project.

---

## Design Principles

### Motion Should Reveal, Not Rearrange

Animated elements resolve into the same layout that exists without animation. Scroll interactions reveal content rather than permanently changing its structure.

### The Interface Should Stay Quiet

Navigation, cursor states, borders, and accent colors provide feedback without competing with the main typography and scientific visuals.

### Accessibility Should Not Feel Bolted On

Accessibility controls use the same visual language as the rest of the interface and modify the underlying interaction systems rather than adding an external accessibility overlay.

### Client-Side JavaScript Should Have a Reason to Exist

Interactive behavior is kept inside focused client components. Static content remains compatible with the server-rendered App Router architecture.

### Visual Identity Should Be Original

The reference websites informed the general exploration of biotech, editorial, and motion-driven design, but the Veyra visual system, layout, content structure, animation behavior, and interaction patterns were developed independently.

---

## Deployment

The current production deployment is:

**https://veyra-biotech-landing.vercel.app/**

For a Vercel deployment, configure:

```env
NEXT_PUBLIC_SITE_URL=https://veyra-biotech-landing.vercel.app
```

Then:

```bash
npm run build
npm run start
```

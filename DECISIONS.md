# Veyra — Design & Product Decisions

> Source of truth for the Veyra Biotechnologies project.  
> Record meaningful design, UX, architecture, animation, and scope decisions here.

---

## 1. Project Objective

Create a premium, original biotechnology landing page for the Capitova Ventures Creative Frontend Developer assessment.

The final result must satisfy two goals:

1. Maximize the probability of progressing to Round 2.
2. Be strong enough to become a portfolio showcase after the assessment.

The website should feel like a real biotechnology company's marketing site, not an interview assignment, template, or technology demonstration.

### Evaluation priorities

- Visual Design — 20%
- Animation & Interaction — 20%
- Frontend Engineering — 20%
- Responsiveness — 15%
- Creativity & Originality — 15%
- Performance & UX — 10%

Optimize for the combined experience rather than maximizing one category at the expense of another.

---

## 2. Brand

### Name

**Veyra Biotechnologies**

### Positioning

Veyra is a fictional biotechnology company working at the intersection of cellular research, precision therapeutics, and biological discovery.

### Core statement

**Engineering life at its smallest scale.**

### Brand personality

- Scientific
- Precise
- Premium
- Intelligent
- Confident
- Human
- Forward-looking

The brand should feel credible without pretending to be an established real-world pharmaceutical company.

Avoid exaggerated medical claims or language implying real clinical outcomes.

---

## 3. Creative Direction

### Direction

**Dark Scientific Luxury**

The visual language combines:

**Biotechnology × Editorial Design × Premium Technology × Scientific Visualization**

The website should feel sophisticated and intentional before the user notices the technology behind it.

### Visual principles

- Large, confident typography
- Strong composition
- Generous negative space
- High contrast
- Restrained biological accent
- Organic forms
- Fine scientific details
- Controlled gradients
- Minimal glass effects
- Layered depth
- Deliberate motion

### Avoid

- Generic blue biotech templates
- Stock DNA imagery
- Excessive glassmorphism
- Excessive neon
- Random glowing gradients
- Overly futuristic "AI website" aesthetics
- Dense card grids
- Decorative animation with no purpose
- Visual effects that reduce readability

The page should feel **premium first and technological second**.

---

## 4. Visual Identity

### Color

Use a near-black foundation with warm/off-white typography and one restrained biological accent.

The accent should establish identity and guide attention rather than appear everywhere.

Use gradients primarily to create depth within the biological visual, not as generic page decoration.

### Typography

Typography is a major part of the identity.

Use a modern, high-quality sans-serif system with:

- Strong display hierarchy
- Large hero typography
- Tight but readable display tracking
- Comfortable body text
- Clear section hierarchy
- Responsive type scaling

Typography should carry substantial visual weight so the page does not depend entirely on graphics.

### Surfaces

Prefer:

- Open layouts
- Dark fields
- Thin borders
- Subtle depth
- Organic shapes

Use glass/translucency only where it has a clear compositional purpose.

---

## 5. Hero Concept

The hero establishes the entire brand.

### Headline

**Engineering life at its smallest scale.**

Supporting copy introduces Veyra's work in cellular research and precision therapeutics.

### Primary CTA

**Explore our research**

### Secondary CTA

**Our approach**

### Hero visual

Create an original interactive cellular/network structure.

The visual should suggest:

- Cells
- Molecular connections
- Biological networks
- Discovery
- Controlled complexity

It should feel alive but not chaotic.

The hero visual is the primary opportunity to demonstrate creative frontend capability.

---

## 6. Core Interaction Concept

The website should behave like a **visual journey through a biological system**.

The cellular visual establishes the world.

As the user scrolls:

**Observe → Decode → Transform**

The visual language gradually moves from biological complexity toward structured understanding.

This principle should influence section transitions, research interactions, and the final CTA.

The page should feel like one connected experience rather than six independent blocks.

---

## 7. Page Architecture

### 01 — Hero

Purpose: establish identity and immediate visual impact.

Includes:

- Navigation
- Headline
- Supporting copy
- CTAs
- Interactive cellular visual

### 02 — Innovation

Core idea:

**Biology is complex. Discovery shouldn't be.**

Introduce Veyra's philosophy through a strong editorial composition.

Use the:

**Observe → Decode → Transform**

narrative.

### 03 — Research

Three research pillars:

#### Cellular Intelligence

Understanding biological systems at cellular scale.

#### Precision Therapeutics

Developing targeted approaches to biological challenges.

#### Molecular Discovery

Turning biological signals into actionable insight.

Research items should have meaningful hover/interaction states rather than being static cards.

### 04 — Capabilities

Present capabilities through an editorial interactive layout:

- Cellular Engineering
- Computational Biology
- Biomarker Discovery
- Therapeutic Design

The user should be able to move between capabilities while the supporting visual/content responds.

This section demonstrates interaction design without requiring excessive complexity.

### 05 — Impact

Use large numerical typography and concise supporting copy.

Example fictional metrics:

**42+**  
Research programs

**18**  
Therapeutic targets

**09**  
Global research partners

These figures are fictional and must be presented as part of the fictional Veyra brand.

The section should feel confident rather than like a SaaS statistics dashboard.

### 06 — Final CTA

Closing statement:

**The next breakthrough starts at the smallest scale.**

Use a simplified continuation of the biological visual language.

The final section should feel like the conclusion of the visual journey rather than another generic CTA block.

---

## 8. Animation System

Animation is a storytelling tool.

Every major animation should answer at least one of:

- Does it explain something?
- Does it establish hierarchy?
- Does it improve interaction?
- Does it create continuity between sections?
- Does it reinforce the biological concept?

### Layer 1 — Entrance

- Navigation reveal
- Hero typography
- Hero visual
- CTA reveal

### Layer 2 — Scroll

- Text reveals
- Section transitions
- Visual transformations
- Number counters
- Research/capability transitions

### Layer 3 — Interaction

- Cursor
- Buttons
- Cards
- Capability selection
- Cellular visual response

### Motion character

Motion should feel:

- Fluid
- Organic
- Precise
- Slightly cinematic
- Controlled

Avoid excessive bounce, elastic effects, or animation that makes the website feel like a demo.

---

## 9. Cellular Visual Decision

The cellular visual is a core creative asset and should be original.

Preferred implementation order:

1. SVG
2. CSS/procedural elements
3. Canvas
4. WebGL/Three.js only if genuinely justified

The visual should support:

- Slow ambient movement
- Pointer response
- Scroll transformation
- Responsive simplification

The goal is not maximum technical complexity.

The goal is **maximum perceived quality per unit of implementation complexity**.

---

## 10. Cursor Decision

Use a custom desktop cursor only if it improves the experience.

It may include:

- Subtle cursor-following motion
- Magnetic CTA behavior
- Contextual interaction states
- Subtle response from the cellular visual

The cursor must:

- Never block interaction
- Never interfere with selection
- Never dominate the content
- Never be required for usability

Disable custom cursor behavior on touch devices.

---

## 11. Responsive Decision

Responsive behavior is part of the design, not a post-production fix.

### Desktop

Use the full visual composition:

- Large typography
- Wide layouts
- Rich interaction
- Full cellular visual

### Tablet

Reduce composition complexity while preserving the hierarchy and visual identity.

### Mobile

Prioritize:

- Typography
- Storytelling
- Touch interaction
- Performance
- Readability

Simplify the cellular visual and remove desktop-specific interactions where appropriate.

No horizontal overflow.

No critical experience should depend on hover.

---

## 12. Technical Direction

Preferred stack:

- Next.js
- TypeScript
- Tailwind CSS
- Framer Motion

Use GSAP only where its capabilities provide a meaningful advantage for complex scroll choreography.

Three.js is optional and should not be introduced merely to demonstrate technical skill.

### Principle

**Use the simplest technology that produces the intended experience at a high level of quality.**

---

## 13. Architecture

The architecture should be small, explicit, and easy for another developer to understand.

Expected structure:

```text
app/
  layout.tsx
  page.tsx
  globals.css

components/
  Navbar/
  Hero/
  CellularVisual/
  Innovation/
  Research/
  ResearchCard/
  Capabilities/
  CapabilityItem/
  Impact/
  FinalCTA/
  Footer/

data/
  research.ts
  capabilities.ts

lib/
  animations.ts
```

The structure can change when implementation reveals a better solution.

Avoid:

- Giant page components
- Premature abstractions
- Excessive component fragmentation
- Generic "UI framework" layers
- Architecture created solely to look sophisticated

---

## 14. Content Strategy

Copy should be:

- Concise
- Specific
- Confident
- Editorial
- Scientifically plausible
- Easy to scan

Avoid generic corporate filler.

The fictional nature of Veyra must remain clear internally, while the public-facing website should feel authentic.

No fabricated clinical claims, patient outcomes, regulatory approvals, or real-world scientific credentials.

---

## 15. Performance

Performance is part of the creative direction.

Prioritize:

- Lightweight visual effects
- Optimized assets
- Minimal dependencies
- Efficient animation
- Avoiding unnecessary rendering
- Responsive image handling
- Appropriate lazy loading
- Reduced client-side work where possible

A visual effect is not successful if it makes the experience worse.

---

## 16. Accessibility

Maintain:

- Semantic HTML
- Logical heading hierarchy
- Keyboard navigation
- Accessible buttons and links
- Appropriate contrast
- Reduced-motion consideration
- Touch accessibility
- Non-pointer alternatives

Animation must never communicate essential information by itself.

---

## 17. Originality

The supplied references are used only for understanding quality and visual territory.

Do not copy:

- Layouts
- Branding
- Copy
- Illustrations
- Distinctive animations
- Assets
- Compositions

Veyra must have an independent visual identity.

The final website should be recognizable as **Veyra**, not as a recreation of a reference.

---

## 18. Portfolio Standard

The project should remain credible after the interview.

Therefore:

- No visible "assignment" language in the website
- No placeholder-quality sections
- No unfinished interactions
- No unnecessary technical experiments
- No fake testimonials
- No broken states
- No desktop-only experience
- No obvious AI-generated filler copy

The project should be presentable as:

**A conceptual premium biotechnology landing page exploring creative frontend engineering, motion, and interactive scientific visualization.**

The implementation should be clean enough to show publicly.

---

## 19. Scope Control

Do not build:

- Backend
- Authentication
- Database
- CMS
- Dashboard
- Blog
- Complex forms
- Multiple pages unless necessary for the experience

The target is one exceptional landing-page experience.

### Target effort

**8–12 focused hours.**

If the experience already feels excellent, stop adding features.

Polish beats breadth.

---

## 20. Decision Log

Only meaningful decisions should be added below during implementation.

Each entry should follow:

### Decision

What changed?

### Reason

Why was it chosen?

### Impact

How does it affect the website, evaluation criteria, or maintainability?

### Trade-off

What was intentionally sacrificed or simplified?

---

## 21. Final Decision Principle

When evaluating a new idea, ask:

1. Does it improve the user experience?
2. Does it strengthen Veyra's identity?
3. Does it support the assessment criteria?
4. Does it improve the portfolio value?
5. Is the implementation complexity justified?
6. Does it preserve performance and accessibility?

If not, do not add it.

**The objective is not to build the most technically complicated website.**

**The objective is to build the most convincing experience we can within the available time.**
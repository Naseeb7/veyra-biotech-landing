@AGENTS.md

# Veyra — Codex Implementation Guide

> **READ-ONCE RULE:** Read `DECISIONS.md` and this file completely before implementation. Internalize both as the project's rulebook for the duration of the task. Do not repeatedly reread them during routine implementation. Revisit them only when a decision is ambiguous, conflicts with implementation reality, or a meaningful design/architectural change is being considered.

---

## 1. Source of Truth

`DECISIONS.md` is authoritative for:

- Brand
- Visual identity
- UX
- Page narrative
- Animation philosophy
- Architecture
- Technical direction
- Scope

This document translates those decisions into implementation rules.

Do not invent a competing design direction.

If implementation reveals a meaningful change, update `DECISIONS.md` before implementing the new direction.

---

## 2. Objective

Build Veyra Biotechnologies as a premium, original, portfolio-quality biotechnology landing page.

The result must:

- Feel like a real-world premium brand
- Demonstrate strong creative frontend engineering
- Have purposeful animation
- Work across desktop, tablet, and mobile
- Maintain good performance
- Be accessible
- Be clean enough for public portfolio presentation

Do not optimize for technical complexity.

Optimize for **perceived quality, usability, and execution**.

---

## 3. Stack

Use:

- Next.js
- TypeScript
- Tailwind CSS
- Framer Motion

Add GSAP only when required for a specific advanced animation.

Do not add Three.js unless the cellular visual genuinely benefits from WebGL.

Avoid unnecessary dependencies.

---

## 4. Project Structure

Prefer:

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

Modify this structure only when there is a clear implementation reason.

Do not create abstractions for their own sake.

---

## 5. Design Direction

Follow:

**Dark Scientific Luxury**

The visual system should use:

- Near-black foundation
- High-contrast typography
- Restrained biological accent
- Large typography
- Generous whitespace
- Organic forms
- Scientific details
- Controlled depth

Avoid:

- Generic blue biotech aesthetics
- Excessive neon
- Excessive glassmorphism
- Stock DNA imagery
- Random gradients
- Visual clutter

The website should feel premium before it feels technical.

---

## 6. Page

Implement:

1. Navbar
2. Hero
3. Innovation
4. Research
5. Capabilities
6. Impact
7. Final CTA
8. Footer

The sections must visually connect into one continuous narrative.

---

## 7. Hero

The hero is the highest-priority section.

Implement:

- Strong display headline
- Supporting copy
- Primary CTA
- Secondary CTA
- Original interactive cellular visual

Headline:

**Engineering life at its smallest scale.**

Primary CTA:

**Explore our research**

Secondary CTA:

**Our approach**

The hero should establish the Veyra identity within the first few seconds.

---

## 8. Cellular Visual

Create an original biological/network visual.

Prefer lightweight implementation:

1. SVG
2. CSS/procedural elements
3. Canvas
4. WebGL only if justified

The visual should support:

- Ambient motion
- Pointer response
- Scroll response
- Responsive simplification

Do not create a technically impressive visual that harms page performance.

---

## 9. Innovation

Build around:

**Observe → Decode → Transform**

Use strong editorial composition and meaningful scroll transitions.

Avoid turning the section into a generic three-card feature block unless implementation clearly benefits from it.

---

## 10. Research

Use three research pillars:

- Cellular Intelligence
- Precision Therapeutics
- Molecular Discovery

Create reusable research components.

Interactions should feel deliberate and premium.

Hover behavior must have a touch-safe equivalent.

---

## 11. Capabilities

Use an interactive editorial layout for:

- Cellular Engineering
- Computational Biology
- Biomarker Discovery
- Therapeutic Design

The selected capability should affect the supporting visual/content.

Avoid unnecessary complex state management.

---

## 12. Impact

Use large typography and animated statistics.

Example values:

- 42+ Research programs
- 18 Therapeutic targets
- 09 Global research partners

These are fictional brand metrics.

Keep the section editorial rather than dashboard-like.

---

## 13. Final CTA

Use:

**The next breakthrough starts at the smallest scale.**

Continue the visual language established by the cellular system.

The final CTA should feel like the conclusion of the page narrative.

---

## 14. Animation Rules

Animation should be:

- Fluid
- Precise
- Organic
- Controlled
- Purposeful

Use three layers.

### Entrance

- Navigation
- Hero text
- Hero visual
- CTAs

### Scroll

- Text reveals
- Section transitions
- Visual transformations
- Counters
- Content transitions

### Interaction

- Buttons
- Cards
- Capability selection
- Cellular visual
- Cursor

Do not animate every element.

Prefer fewer high-quality interactions.

---

## 15. Cursor

Implement a custom cursor for pointer devices only if it improves the experience.

Possible behavior:

- Smooth following
- Magnetic CTA
- Contextual states
- Cellular visual response

Requirements:

- Never block clicks
- Never interfere with selection
- Never dominate content
- Never be required for navigation

Remove it on touch devices.

---

## 16. Responsive

Desktop, tablet, and mobile are first-class experiences.

Check every section at all major breakpoints.

Mobile must have:

- No horizontal overflow
- Strong typography
- Correct spacing
- Touch-friendly controls
- Simplified cellular visual
- No hover dependency
- Reduced animation complexity where necessary

---

## 17. Accessibility

Use:

- Semantic elements
- Correct heading hierarchy
- Keyboard-accessible interactions
- Accessible controls
- Sufficient contrast
- Reduced-motion support where practical
- Meaningful labels

Never make essential content dependent on animation or pointer interaction.

---

## 18. Performance

Prioritize:

- Minimal dependencies
- Optimized assets
- Efficient animation
- Limited continuous rendering
- Appropriate lazy loading
- Minimal unnecessary client components
- Avoiding expensive effects

Test the experience on a lower-powered/mobile context before finalizing.

---

## 19. Git & Commit Conventions

Use semantic commit messages throughout development.

Preferred prefixes:

- `feat:` — new functionality or user-facing capability
- `fix:` — bug or behavior correction
- `refactor:` — code restructuring without changing behavior
- `perf:` — performance improvement
- `chore:` — tooling, configuration, dependencies, or maintenance
- `docs:` — documentation changes
- `style:` — formatting or non-functional styling changes
- `test:` — adding or modifying tests

Examples:

- `chore: initialize Veyra project`
- `feat: build hero section`
- `feat: add interactive cellular visual`
- `fix: improve mobile hero layout`
- `perf: optimize cellular animation`
- `refactor: simplify animation utilities`
- `docs: update project decisions`

### Commit rules

- Keep commits focused on one meaningful change where practical.
- Use descriptive commit messages.
- Do not use vague messages such as `update`, `changes`, `final`, or `misc`.
- Commit working milestones rather than every minor edit.
- Keep `DECISIONS.md` and `CODEX.md` version-controlled.
- Do not commit build artifacts, secrets, or generated files that should be ignored.

---

## 20. Code Quality

Code must be:

- Type-safe
- Readable
- Maintainable
- Appropriately componentized
- Consistent
- Free of unnecessary duplication

Avoid:

- Giant components
- Premature abstraction
- Dead code
- Unused packages
- Repeated hardcoded content
- Complex architecture without a real need

---

## 21. Content

Write concise, premium, scientifically plausible fictional copy.

Avoid:

- Generic AI-style corporate language
- Excessive marketing claims
- Fake scientific credentials
- Fake clinical results
- Real-world medical claims

The brand should feel authentic without pretending that Veyra is an actual company.

---

## 22. Development Order

Build in this sequence:

1. Project foundation
2. Global styles and typography
3. Page structure
4. Navbar
5. Hero composition
6. Cellular visual
7. Innovation
8. Research
9. Capabilities
10. Impact
11. Final CTA
12. Footer
13. Animation pass
14. Responsive pass
15. Accessibility pass
16. Performance pass
17. Final visual polish

Do not spend excessive time polishing an isolated section before the complete page exists.

---

## 23. Quality Gate

Before considering the implementation complete, verify:

### Visual

- Does it look premium without animation?
- Is the visual identity coherent?
- Does it feel original?
- Does it look like a real company?

### Interaction

- Do animations improve the experience?
- Does the page have a clear motion language?
- Are interactions responsive and predictable?

### Engineering

- Is the component structure understandable?
- Is the code clean?
- Are dependencies justified?

### Responsive

- Does mobile feel intentionally designed?
- Are there any overflow or interaction problems?

### Performance

- Are animations efficient?
- Are assets optimized?
- Is unnecessary client-side work avoided?

### Accessibility

- Can the page be navigated without a mouse?
- Are controls understandable?
- Is reduced motion considered?

### Portfolio

- Would this be comfortable to show publicly?
- Does anything look unfinished?
- Does anything look obviously like an interview-task shortcut?

---

## 24. Scope

Do not implement:

- Backend
- Authentication
- Database
- CMS
- Dashboard
- Blog
- Complex forms
- Unnecessary pages

One exceptional landing-page experience is the objective.

Target total implementation effort:

**8–12 focused hours.**

If the website already looks excellent, stop adding features and spend remaining time on polish.

---

## 25. Implementation Principle

When two approaches can produce the same perceived result, choose the:

1. Simpler
2. More performant
3. More maintainable
4. More accessible

solution.

**Do not add technology for technology's sake.**

The finished website should demonstrate that the developer knows not only how to build impressive interfaces, but also **when not to over-engineer them.**

---

## 26. Tailwind-First Styling Architecture & Rule

Veyra uses a Tailwind-first styling architecture.

Use standard Tailwind utilities whenever they reasonably express the intended design.

Do not create component-specific design tokens in `@theme`.

`@theme` is reserved for genuinely global semantic values only:

- background
- foreground
- muted
- accent
- border
- font configuration

Do not move component-specific values into `@theme` merely to avoid arbitrary Tailwind values.

Do not introduce custom spacing, sizing, typography, breakpoint, motion, radius, perspective, or component-specific tokens into `@theme`.

Prefer simple Tailwind utilities such as:
`max-w-2xl`, `w-4/5`, `gap-8`, `gap-12`, `px-6`, `py-10`, `text-7xl`, `leading-none`, `tracking-tight`, `rounded-sm`.

Avoid `clamp()`, `min()`, `max()`, and `calc()` when a simpler Tailwind utility produces an acceptable result.

Arbitrary Tailwind values are allowed when genuinely necessary for the visual design. Do not replace a correct visual value simply for the sake of eliminating arbitrary values.

Visual fidelity takes priority over styling-system purity.

Never change an existing visual value during a code-architecture cleanup unless explicitly instructed.

## 27. Layout System Rule

Use CSS Grid when elements require explicit two-dimensional alignment or multiple column relationships.

Use Flexbox when elements are primarily arranged along one axis.

Do not default to 12-column Grid for editorial layouts simply because it is available. Choose the simplest layout system that naturally represents the composition.

# Red Pluto Analytics - Modern Design Guidelines

## Design Approach: Reference-Based (Enterprise Tech Hybrid)

**Primary References**: Stripe (professional clarity) + Linear (modern sophistication) + Vercel (technical elegance)

**Justification**: As a B2B data analytics and AI consultancy, Red Pluto needs to project technical expertise and trustworthiness while appearing modern and innovative. The hybrid approach combines Stripe's authoritative professionalism with Linear's refined aesthetic and Vercel's technical confidence.

**Core Principles**:
- Data-forward: Let insights and expertise shine through clean, spacious design
- Enterprise credibility: Professional without being corporate or stale
- Technical sophistication: Modern interface that reflects cutting-edge capabilities
- Trust-building: Clear hierarchy, consistent patterns, testimonial-forward

---

## Color Palette

**Light Mode**:
- Primary: 220 70% 50% (Professional deep blue)
- Secondary: 220 15% 20% (Charcoal for text/headings)
- Accent: 280 60% 55% (Purple for CTAs and highlights - subtle, not overwhelming)
- Background: 0 0% 100% (Pure white)
- Surface: 220 15% 97% (Light gray for cards)
- Border: 220 13% 90%

**Dark Mode**:
- Primary: 220 75% 60% (Brighter blue)
- Secondary: 220 10% 95% (Off-white text)
- Accent: 280 55% 65% (Lighter purple)
- Background: 220 15% 8% (Deep navy-black)
- Surface: 220 12% 12% (Elevated surfaces)
- Border: 220 10% 18%

---

## Typography

**Font Stack**:
- Primary: 'Inter' via Google Fonts - modern, highly legible for data/tech content
- Monospace: 'JetBrains Mono' for code snippets, technical elements

**Scale**:
- H1 (Hero): text-5xl md:text-6xl lg:text-7xl, font-bold, tracking-tight
- H2 (Sections): text-3xl md:text-4xl lg:text-5xl, font-bold
- H3 (Cards/Features): text-xl md:text-2xl, font-semibold
- Body: text-base md:text-lg, font-normal, leading-relaxed
- Small: text-sm, font-medium (labels, captions)

---

## Layout System

**Spacing Primitives**: Tailwind units 4, 8, 12, 16, 20, 24, 32
- Consistent section padding: py-16 md:py-24 lg:py-32
- Card padding: p-8 md:p-12
- Element gaps: gap-4, gap-8, gap-12
- Container: max-w-7xl mx-auto px-4 md:px-8

**Grid System**:
- Expertise cards: grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8
- Benefits/Features: grid-cols-1 lg:grid-cols-2 gap-12
- Testimonials: grid-cols-1 md:grid-cols-3 gap-8

---

## Component Library

**Navigation**:
- Sticky header with blur backdrop (backdrop-blur-lg bg-white/80 dark:bg-slate-900/80)
- Clean logo left, horizontal nav center, CTA button right
- Mobile: Slide-out menu with smooth transitions

**Hero Section**:
- Full-width with gradient overlay on image (from-blue-900/90 to-purple-900/60)
- Large, bold headline with supporting subtext
- Dual CTA buttons: Primary (filled) + Secondary (outline with blur bg)
- Subtle animated data visualization elements or particles

**Expertise Cards**:
- Elevated cards with hover lift effect (hover:shadow-xl transition-all)
- Icon at top (Material Icons or Heroicons)
- Service title, brief description, "Learn More →" link
- Border-l-4 accent color for visual interest

**Advisory Section**:
- Two-column layout on desktop: List left, supporting visual/graphic right
- Checkmark icons (Heroicons) for list items
- Clean, scannable format with ample breathing room

**Benefits Section**:
- Alternating image-text layout (zigzag pattern)
- Large supporting images with rounded corners
- Stats/numbers highlighted in accent color with large typography
- Icon integration for each benefit

**Testimonials**:
- Card-based carousel with 3 visible at desktop
- Client photo, quote, name, title, company
- Subtle background pattern or gradient
- Navigation dots below

**Footer**:
- Three-column layout: Company info + Quick links + Contact/Social
- Newsletter signup with inline form
- Trust indicators: "Trusted by X companies", certifications
- Clean dividers between sections

**CTA Sections**:
- High-contrast background (gradient or solid accent)
- Centered content with large heading
- Primary button + supporting text
- Appears between major sections

---

## Animations

**Minimal, Purposeful Only**:
- Scroll-triggered fade-in for sections (opacity + slight Y translate)
- Card hover effects: subtle lift (translateY(-4px)) + shadow increase
- Button interactions: scale on active, smooth color transitions
- NO complex animations, particles, or distracting movements
- Page transitions: simple fade

---

## Images

**Hero Section**: 
- Large, professional image showing data visualization, team collaboration, or abstract tech/network graphics
- Overlay gradient for text readability
- Dimensions: Full viewport width, 60-70vh height

**Benefits Section**:
- 4-5 high-quality images alternating with text
- Images should depict: dashboards in action, team meetings, cloud infrastructure visualizations, AI/ML interfaces
- Rounded corners (rounded-2xl), subtle shadow

**Expertise Cards**:
- Icons instead of images for cleaner, faster loading
- Use Heroicons: ChartBarIcon, CpuChipIcon, CloudIcon, ServerIcon, etc.

**Testimonial Avatars**:
- Circular client photos (rounded-full, w-16 h-16)
- Use provided images or professional placeholders

**About/Team Page**:
- Team photo grid with hover overlays
- Office/workspace images

**No images needed for**: Navigation, footer, CTA sections (rely on gradients/solid colors)

---

## Dark Mode Implementation

- Seamless toggle in navigation
- All backgrounds, text, borders, cards adapt consistently
- Form inputs: dark surface with light borders
- Maintain color contrast ratios (WCAG AA minimum)
- Images: slight opacity reduction (opacity-90) to reduce brightness
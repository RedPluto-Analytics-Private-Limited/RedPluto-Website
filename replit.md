# RedPluto Analytics

## Overview

RedPluto Analytics is an end-to-end technology partner ("Start-to-Outcome as a Service"). This **static website** presents its four verticals: Product Innovation, Digital Engineering, Embedded Engineering & Talent, and Technology Advisory. The application uses a hybrid design approach inspired by Stripe, Linear, and Vercel to project technical sophistication while maintaining enterprise credibility.

**Note:** This is a frontend-only static site with no backend server or database.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build System:**
- React with JavaScript for component development
- Vite as the build tool and development server for fast hot module replacement
- Path aliases configured for clean imports (`@/`, `@assets/`)
- Static site deployment configured

**UI Component System:**
- shadcn/ui component library (New York style variant) for consistent, accessible UI components
- Radix UI primitives as the foundation for complex components (dialogs, dropdowns, navigation, etc.)
- Tailwind CSS for utility-first styling with custom theme configuration
- Class Variance Authority (CVA) for managing component variants
- Design system emphasizes professional clarity with modern sophistication, using enterprise tech aesthetics

**Routing:**
- wouter for client-side routing
- All routes are static and handled on the frontend

**Styling Approach:**
- Custom CSS variables for theme consistency (light/dark mode support)
- Professional color palette: logo navy headings, blue primary (217 69% 37%), sky-blue highlights, small red accents
- Typography: Inter font family for clarity
- Responsive design with mobile-first breakpoints

### Pages

- **Home** (`/`) - Hero section with company overview and statistics
- **About Us** (`/about`) - Company information and team
- **Technology Advisory** (`/advisory`) - AI, Agentic AI, ERP, cloud, data, and technology consulting
- **Digital Engineering** (`/expertise`) - Custom software, Agentic AI, ERP, automation, and data engineering
- **Embedded Engineering & Talent** (`/staffing`) - FDE, staff augmentation, engagement models, and skills
- **Industries** (`/industries`) - Industries and use cases
- **Products** (`/products`) - Overview of CPluto AI, UdyamNX, DocsNX, and ExpoNX
- **Product pages** (`/products/<id>`) - One page per product. Old `/products#<id>` links redirect here
- **Career** (`/career`) - Job opportunities
- **Contact Us** (`/contact`) - Contact form and information

### Shared Content

- `client/src/lib/verticals.js` - Verticals, engineering services, advisory services, and contact form topics
- `client/src/lib/products.js` - Product content and website links

### Enquiry Forms

- The contact form and the team request form (`/staffing#team-request`) send to Web3Forms when `VITE_WEB3FORMS_KEY` is set at build time. Without it, they open a pre-filled email.
- The career form always opens a pre-filled email, and the applicant attaches the resume there.

### External Dependencies

**UI & Component Libraries:**
- @radix-ui/* family for accessible, unstyled UI primitives
- lucide-react for icon components
- react-icons for company logos
- framer-motion for animations

**Form Handling:**
- react-hook-form for performant form state management
- @hookform/resolvers for schema validation integration
- Zod for form validation

**Development Tools:**
- Replit-specific plugins for development experience
- PostCSS with Tailwind and Autoprefixer

**Utility Libraries:**
- clsx and tailwind-merge (via cn utility) for conditional className management
- date-fns for date manipulation

**Build & Development:**
- Vite for frontend bundling and dev server
- Static deployment to `dist/public`

## Deployment

This site is configured for static deployment:
- **Build command:** `npm run build`
- **Output directory:** `dist/public`
- **Deployment type:** Static

## Development

To run locally:
```
npx vite --host 0.0.0.0 --port 5000
```

The site will be available at `http://localhost:5000`

GDC Capital — Marketing Website (Next.js + Tailwind, JSX)

Getting started

1. Install dependencies:
   npm install
2. Run the dev server:
   npm run dev
3. Build for production:
   npm run build
4. Start production server:
   npm start

Tech stack

- Next.js (pages router, JSX only)
- Tailwind CSS v4
- ESLint (Next.js config)
- Jest + React Testing Library (example test)

Structure

- src/pages: 8 pages (Home, About, Services, Projects, Testimonials, Careers, Contact, Pricing)
- src/components: shared UI (Header, Footer, Hero, ServiceCard, ProjectCard, Modal, ContactForm, LogoGrid, SchemaData)
- src/hooks: useWindowSize, useFormValidation
- src/utils/constants.js: colors, nav, copy
- public/images: placeholder assets

Accessibility checklist

- Semantic headings and landmarks (header, main, footer)
- Sufficient color contrast (Steel/Charcoal #212121 text on Concrete Light #F5F5F5)
- Focusable interactive elements with visible focus states
- aria-labels on icons and modal semantics

SEO

- Per-page <title> and <meta description>
- JSON-LD via src/components/SchemaData.jsx

Replace placeholders

- Swap images in public/images (hero.svg, project-*.svg, logo.svg)
- Update contact details in src/utils/constants.js

Testing

- Run tests: npm test

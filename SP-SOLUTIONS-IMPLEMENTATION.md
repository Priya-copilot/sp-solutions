# SP Solutions Website Implementation

## Goal

Build a responsive, brochure-accurate, single-page static website in the existing Angular 21 project. Use the reference site for visual inspiration, but preserve the brochure's structure and company information.

## Brand and Content

Use:

- **Company:** SP Solutions
- **Tagline:** Powering Reliability. Delivering Solutions.
- **Address:** G.P. 243, Raichur - 584128, Karnataka
- **Phones:** +91 8088856283, +91 8971070801
- **Email:** sp.solutions1929@gmail.com

Do not invent staff details, project counts, certifications, years of operation, or client names.

## Page Sections

Build these sections in order:

1. Sticky header
2. Industrial hero
3. About SP Solutions
4. Key strengths
5. Services
6. Products
7. Industries served
8. Export services
9. Quality and reliability highlights
10. Contact form and company details
11. Footer
12. Mobile floating call and enquiry actions

## Header

- Logo/text lockup on the left.
- Links: Home, About, Services, Products, Exports, Contact.
- Desktop navigation plus a `Get a Quote` button.
- Accessible mobile hamburger menu.
- Fixed compact header after scrolling.
- Smooth anchor scrolling and active-section highlighting.

## Hero

Create a full-width industrial hero with:

- Navy-to-blue overlay.
- Power-plant, turbine, boiler, or industrial infrastructure image.
- Eyebrow: `Industrial Engineering & Export Solutions`
- Heading: `Powering Reliability. Delivering Solutions.`
- Brief brochure-accurate introduction.
- Buttons: `Explore Services`, `Request a Quote`, and `Call Now`.
- Highlights: Complete Solutions, Maximum Performance, Reliable Service, Customer-Focused Approach.

## About

Create a two-column section:

- Experienced technical professionals.
- Quality products and reliable service.
- Cost-effective, timely, and customer-focused delivery.
- Industrial image with floating cards for quality, cost, delivery, and support.

## Key Strengths

Add six feature items:

1. Skilled technical team
2. Quality products from reputed manufacturers
3. Prompt service and on-time delivery
4. Customer-centric approach
5. Competitive pricing
6. Safety and reliability

Use simple, consistent line icons.

## Services

Build a responsive card grid for:

- Transformer Services
- HT & LT Breaker Services
- VFD Drive Services
- Motor Services and Rewinding
- Electrical Panels and Automation
- Switchyard and Electrical Works
- Instrumentation
- Industrial Automation
- Steam Turbine Services
- Boiler Services
- Mechanical, Electrical and Instrumentation Spares
- Electrical and Mechanical Works

Each card should have an image or icon, title, short description, and optional expandable detail.

## Products

Build a uniform card grid for:

- Power Transformers
- HT & LT Switchgear
- VFD Drives
- Motors
- Control and Automation Panels
- Instrumentation

Use consistent catalog-style images on pale industrial backgrounds.

## Industries and Exports

Industries:

- Power plants
- Cement plants
- Sugar plants
- Industrial process facilities
- Export customers

Exports section:

- Heading: `Export Services`
- Subheading: `Reliable mechanical, electrical and instrumentation spares across the globe`
- Include: mechanical/electrical/instrumentation spares, on-time delivery, global quality standards, competitive pricing, and dedicated support.
- Show brochure countries: Thailand, Kenya, Philippines, Uganda, and Vietnam.
- Use `and more` for other destinations.
- Optional world map or trade-route graphic.

## Contact

Create a two-column contact area with company details and an enquiry form.

Form fields:

- Name - required
- Company - optional
- Phone - required
- Email - optional
- Service - required
- Country - required for export enquiries
- Message - required

Validate required fields and submit through a clearly configured static form or preformatted email link. Do not report successful submission unless it is actually successful.

## Visual Design

Colors:

- Navy: `#0B1F4A`
- Industrial blue: `#1854B8`
- Signal red: `#D92328`
- White: `#FFFFFF`
- Light gray: `#F3F6FA`
- Dark gray: `#26364A`

Typography:

- Headings: Barlow Condensed or Oswald
- Body: Inter or Open Sans

Style:

- Crisp industrial blue, navy, red, and white.
- 12px to 18px card radius.
- Thin borders and subtle shadows.
- Minimal hover and reveal animations.
- Support reduced-motion preferences.

## Angular Structure

Use reusable components and data:

- `src/app/components/header`
- `src/app/home`
- `src/app/components/footer`
- `src/app/data/site-data.ts`

Use typed arrays for navigation, services, products, strengths, and export countries.

```typescript
interface ServiceItem {
  title: string;
  description: string;
  icon?: string;
  image?: string;
}

interface ProductItem {
  title: string;
  image: string;
  description?: string;
}

interface ExportCountry {
  name: string;
  flag: string;
}
```

Keep the site free of external APIs and backend dependencies.

## Assets

Add assets under `public/` or `src/assets/` for:

- SP Solutions logo
- Industrial hero
- Transformer
- HT/LT switchgear
- VFD drive
- Motor
- Control panel
- Instrumentation
- Steam turbine
- Boiler
- Export/world graphic
- Country flags
- Open Graph image sized `1200 × 630`

Use WebP when practical.

## SEO

Set:

- Title: `SP Solutions | Electrical, Automation, Turbine & Boiler Services`
- Brochure-accurate meta description.
- Canonical URL after deployment.
- Open Graph title, description, and image.
- Organization and local-business structured data.
- Semantic heading hierarchy.
- Alt text and lazy loading for meaningful images.

Primary terms:

- SP Solutions Raichur
- Transformer services Raichur
- Industrial automation Karnataka
- Motor rewinding services
- Steam turbine and boiler services
- Electrical instrumentation export

## Responsive and Accessibility Requirements

- Desktop container: 1280px to 1440px.
- Two-column tablet layouts where appropriate.
- One-column mobile layouts.
- Minimum mobile tap target: 44px.
- Keyboard-accessible navigation and form.
- Visible focus states.
- Strong text/background contrast.
- `aria-label` for icon-only controls.
- No horizontal overflow.
- Proper mobile menu expanded/collapsed state.

## Acceptance Criteria

The implementation is complete when:

- The site matches the brochure content and contact details.
- The layout works at mobile, tablet, laptop, and widescreen sizes.
- Navigation, smooth scrolling, call, email, WhatsApp, and enquiry actions work.
- Images have fallbacks or meaningful alt text.
- There are no broken links or console errors.
- `npm run build` succeeds.
- The production output is fully static.
- The result loads quickly and remains readable on small screens.

## Implementation Order

1. Configure global styles and design tokens.
2. Implement header and mobile navigation.
3. Build hero and about sections.
4. Add strength, service, and product data cards.
5. Build industries, export, contact, and footer sections.
6. Add metadata and structured data.
7. Optimize assets.
8. Test desktop/mobile behavior.
9. Run the production build.

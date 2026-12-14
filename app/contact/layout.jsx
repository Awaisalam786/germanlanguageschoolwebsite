import { withPageOpenGraph, ORGANIZATION_ID } from '../../src/lib/seo';
import SchemaMarkup from '../../src/components/SchemaMarkup';

export const metadata = withPageOpenGraph({
  title: 'Contact Us',
  description: 'Contact German Learning School on WhatsApp or email for admissions, course fees, and batch schedules for German A1–B2 classes in Pakistan.',
  alternates: {
    canonical: '/contact',
  },
});

// Page-specific JSON-LD. The root layout already emits an EducationalOrganization
// and WebSite node on every page; this ContactPage node gives this route its own,
// correctly-typed entity (Google was otherwise only seeing the global org/website pair here).
const contactPageSchema = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  "@id": "https://germanlearningschool.com/contact#webpage",
  "url": "https://germanlearningschool.com/contact",
  "name": "Contact German Learning School",
  "isPartOf": { "@id": "https://germanlearningschool.com/#website" },
  "about": { "@id": ORGANIZATION_ID },
  "description": "Contact German Learning School on WhatsApp or email for admissions, course fees, and batch schedules for German A1–B2 classes in Pakistan."
};

export default function Layout({ children }) {
  return (
    <>
      <SchemaMarkup schema={contactPageSchema} />
      {children}
    </>
  );
}

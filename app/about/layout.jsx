import { withPageOpenGraph, ORGANIZATION_ID } from '../../src/lib/seo';
import SchemaMarkup from '../../src/components/SchemaMarkup';

export const metadata = withPageOpenGraph({
  title: 'About Us',
  description: 'About German Learning School: our mission, teaching approach and track record helping students in Pakistan learn German for Goethe, telc, TestDaF and ÖSD exams.',
  alternates: {
    canonical: '/about',
  },
});

// Page-specific JSON-LD. The root layout already emits an EducationalOrganization
// and WebSite node on every page; this AboutPage node gives this route its own,
// correctly-typed entity (Google was otherwise only seeing the global org/website pair here).
const aboutPageSchema = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  "@id": "https://germanlearningschool.com/about#webpage",
  "url": "https://germanlearningschool.com/about",
  "name": "About German Learning School",
  "isPartOf": { "@id": "https://germanlearningschool.com/#website" },
  "about": { "@id": ORGANIZATION_ID },
  "description": "About German Learning School: our mission, teaching approach, and track record helping students across Pakistan learn German for Goethe, telc, TestDaF and ÖSD exams."
};

export default function Layout({ children }) {
  return (
    <>
      <SchemaMarkup schema={aboutPageSchema} />
      {children}
    </>
  );
}

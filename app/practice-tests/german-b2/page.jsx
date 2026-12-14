import PracticeTestLevelPage from '../../../src/components/PracticeTestLevelPage';
import { withPageOpenGraph } from '../../../src/lib/seo';

export const metadata = withPageOpenGraph({
  title: {
    absolute: 'German B2 Practice & Grammar Exercises | Free Online Test',
  },
  description: 'Prepare with German B2 practice materials and grammar exercises online. Review upper-intermediate syntax, formal register, and reading for Goethe B2 and TestDaF.',
  alternates: {
    canonical: '/practice-tests/german-b2',
  },
  openGraph: {
    title: 'German B2 Practice & Grammar Exercises | Free Online Test',
    description: 'Prepare with German B2 practice materials and grammar exercises online. Review upper-intermediate syntax, formal register, and reading for Goethe B2 and TestDaF.',
    url: 'https://germanlearningschool.com/practice-tests/german-b2',
    siteName: 'German Learning School',
    locale: 'en_PK',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'German B2 Practice & Grammar Exercises | Free Online Test',
    description: 'Prepare with German B2 practice materials and grammar exercises online. Review upper-intermediate syntax, formal register, and reading for Goethe B2 and TestDaF.',
  },
});

export default function GermanB2PracticePage() {
  return <PracticeTestLevelPage level="B2" />;
}

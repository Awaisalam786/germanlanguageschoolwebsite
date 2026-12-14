import PracticeTestLevelPage from '../../../src/components/PracticeTestLevelPage';
import { withPageOpenGraph } from '../../../src/lib/seo';

export const metadata = withPageOpenGraph({
  title: {
    absolute: 'German A2 Practice & Grammar Exercises | Free Online Test',
  },
  description: 'Practice German A2 online with free grammar exercises and mock tests. Master the Perfekt tense, Dative case, and vocabulary for Goethe and telc A2 exam prep.',
  alternates: {
    canonical: '/practice-tests/german-a2',
  },
  openGraph: {
    title: 'German A2 Practice & Grammar Exercises | Free Online Test',
    description: 'Practice German A2 online with free grammar exercises and mock tests. Master the Perfekt tense, Dative case, and vocabulary for Goethe and telc A2 exam prep.',
    url: 'https://germanlearningschool.com/practice-tests/german-a2',
    siteName: 'German Learning School',
    locale: 'en_PK',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'German A2 Practice & Grammar Exercises | Free Online Test',
    description: 'Practice German A2 online with free grammar exercises and mock tests. Master the Perfekt tense, Dative case, and vocabulary for Goethe and telc A2 exam prep.',
  },
});

export default function GermanA2PracticePage() {
  return <PracticeTestLevelPage level="A2" />;
}

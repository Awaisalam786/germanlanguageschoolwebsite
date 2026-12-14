import PracticeTestLevelPage from '../../../src/components/PracticeTestLevelPage';
import { withPageOpenGraph } from '../../../src/lib/seo';

export const metadata = withPageOpenGraph({
  title: {
    absolute: 'German B1 Practice Test & Grammar Exercises | Free Online',
  },
  description: 'Take our free German B1 practice test and grammar exercises online. Test intermediate subordinate clauses, passive voice, and vocabulary for the Goethe B1 exam.',
  alternates: {
    canonical: '/practice-tests/german-b1',
  },
  openGraph: {
    title: 'German B1 Practice Test & Grammar Exercises | Free Online',
    description: 'Take our free German B1 practice test and grammar exercises online. Test intermediate subordinate clauses, passive voice, and vocabulary for the Goethe B1 exam.',
    url: 'https://germanlearningschool.com/practice-tests/german-b1',
    siteName: 'German Learning School',
    locale: 'en_PK',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'German B1 Practice Test & Grammar Exercises | Free Online',
    description: 'Take our free German B1 practice test and grammar exercises online. Test intermediate subordinate clauses, passive voice, and vocabulary for the Goethe B1 exam.',
  },
});

export default function GermanB1PracticePage() {
  return <PracticeTestLevelPage level="B1" />;
}

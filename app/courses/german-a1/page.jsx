import CourseLevelPage from '../../../src/components/CourseLevelPage';
import { withPageOpenGraph } from '../../../src/lib/seo';

export const metadata = withPageOpenGraph({
  title: {
    absolute: 'German A1 Course Online in Pakistan | German Learning School',
  },
  description: 'Join our live online German A1 course in Pakistan on Zoom. Master beginner grammar and everyday vocabulary with Goethe & telc A1 exam prep.',
  alternates: {
    canonical: '/courses/german-a1',
  },
  openGraph: {
    title: 'German A1 Course Online in Pakistan | German Learning School',
    description: 'Join our live online German A1 course in Pakistan on Zoom. Master beginner grammar and everyday vocabulary with Goethe & telc A1 exam prep.',
    url: 'https://germanlearningschool.com/courses/german-a1',
    siteName: 'German Learning School',
    locale: 'en_PK',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'German A1 Course Online in Pakistan | German Learning School',
    description: 'Join our live online German A1 course in Pakistan on Zoom. Master beginner grammar and everyday vocabulary with Goethe & telc A1 exam prep.',
  },
});

export default function GermanA1() {
  return <CourseLevelPage level="A1" />;
}

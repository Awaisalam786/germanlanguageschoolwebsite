import { withPageOpenGraph } from '../../src/lib/seo';

export const metadata = withPageOpenGraph({
  title: 'German Courses & Fees (A1–B2)',
  description: 'German language courses from A1 to B2, live on Zoom with experienced teachers. Goethe and telc exam preparation, flexible batches, and affordable fees.',
  alternates: {
    canonical: '/courses',
  },
});

export default function Layout({ children }) {
  return <>{children}</>;
}

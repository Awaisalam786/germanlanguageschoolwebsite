import { supabase } from '../src/lib/supabaseClient';
import { CONTENT_GATED_ROUTES, hasGenuineContent } from '../src/lib/publicContent';

export const revalidate = 3600; // Regenerate sitemap hourly so newly published blog posts get added automatically

export default async function sitemap() {
  const baseUrl = 'https://germanlearningschool.com';

  const staticRoutes = [
    '',
    '/courses',
    '/courses/german-a1',
    '/courses/german-a2',
    '/courses/german-b1',
    '/courses/german-b2',
    '/german-a1-syllabus',
    '/goethe-exam-preparation',
    '/telc-exam-preparation',
    '/testdaf-preparation',
    '/osd-exam-preparation',
    '/german-language-requirements-germany',
    '/about',
    '/contact',
    '/faq',
    '/blog',
    '/teachers',
    '/gallery',
    '/testimonials',
    '/howItWorks',
    '/enroll',
    '/translator',
    '/practice-tests',
    '/practice-tests/noun-builder',
    '/practice-tests/german-a1',
    '/practice-tests/german-a2',
    '/practice-tests/german-b1',
    '/practice-tests/german-b2',
    '/founder',
    '/books',
    '/resources'
  ];

  // /teachers, /gallery, /books and /testimonials are listed only while they
  // have genuine content (same check as their noindex metadata). If the check
  // fails the URL stays in, as before.
  const emptyRoutes = new Set();
  await Promise.all(
    CONTENT_GATED_ROUTES.map(async (route) => {
      if ((await hasGenuineContent(route)) === false) emptyRoutes.add(route);
    })
  );

  // Homepage and its Urdu version (/ur) declare each other as language
  // alternates, matching the hreflang links (including x-default) in their
  // page metadata (see app/page.jsx and app/ur/page.jsx).
  const homeLanguages = {
    en: `${baseUrl}`,
    ur: `${baseUrl}/ur`,
    'x-default': `${baseUrl}`,
  };

  // `priority` and `changeFrequency` only (no lastModified here — we don't
  // track real edit timestamps for these static routes, and a made-up date
  // would be misleading). Note: per Google's own Search Central documentation,
  // Google ignores both `priority` and `changeFrequency` entirely — they are
  // not a ranking or crawl-priority signal for Google Search. They're kept
  // here only because they're part of the standard sitemap protocol (other
  // crawlers/tools may read them); treat this as sitemap-spec completeness,
  // not an SEO technique. Anything not listed falls back to the 'default'
  // entry.
  const priorityByRoute = {
    '': { priority: 1.0, changeFrequency: 'daily' },
    '/courses': { priority: 0.9, changeFrequency: 'weekly' },
    '/courses/german-a1': { priority: 0.9, changeFrequency: 'weekly' },
    '/courses/german-a2': { priority: 0.9, changeFrequency: 'weekly' },
    '/courses/german-b1': { priority: 0.9, changeFrequency: 'weekly' },
    '/courses/german-b2': { priority: 0.9, changeFrequency: 'weekly' },
    '/practice-tests': { priority: 0.8, changeFrequency: 'weekly' },
    '/practice-tests/german-a1': { priority: 0.7, changeFrequency: 'monthly' },
    '/practice-tests/german-a2': { priority: 0.7, changeFrequency: 'monthly' },
    '/practice-tests/german-b1': { priority: 0.7, changeFrequency: 'monthly' },
    '/practice-tests/german-b2': { priority: 0.7, changeFrequency: 'monthly' },
    '/practice-tests/noun-builder': { priority: 0.6, changeFrequency: 'monthly' },
    '/goethe-exam-preparation': { priority: 0.8, changeFrequency: 'monthly' },
    '/telc-exam-preparation': { priority: 0.8, changeFrequency: 'monthly' },
    '/testdaf-preparation': { priority: 0.8, changeFrequency: 'monthly' },
    '/osd-exam-preparation': { priority: 0.8, changeFrequency: 'monthly' },
    '/german-a1-syllabus': { priority: 0.7, changeFrequency: 'monthly' },
    '/german-language-requirements-germany': { priority: 0.7, changeFrequency: 'monthly' },
    '/enroll': { priority: 0.7, changeFrequency: 'monthly' },
    '/contact': { priority: 0.6, changeFrequency: 'yearly' },
    '/about': { priority: 0.5, changeFrequency: 'yearly' },
    '/founder': { priority: 0.4, changeFrequency: 'yearly' },
    '/faq': { priority: 0.6, changeFrequency: 'monthly' },
    '/blog': { priority: 0.7, changeFrequency: 'daily' },
    default: { priority: 0.5, changeFrequency: 'monthly' },
  };

  const staticRouteEntries = staticRoutes
    .filter((route) => !emptyRoutes.has(route))
    .map((route) => ({
      url: `${baseUrl}${route}`,
      ...(priorityByRoute[route] || priorityByRoute.default),
      ...(route === '' ? { alternates: { languages: homeLanguages } } : {})
    }));
  staticRouteEntries.splice(1, 0, {
    url: `${baseUrl}/ur`,
    priority: 0.9,
    changeFrequency: 'daily',
    alternates: { languages: homeLanguages }
  });

  let blogRoutes = [];
  try {
    const { data: posts } = await supabase
      .from('blog_posts')
      .select('*')
      .eq('status', 'Published');

    if (posts) {
      blogRoutes = posts
        .filter((post) => post.slug !== 'german-a1-syllabus')
        .map((post) => {
          const routeObj = { url: `${baseUrl}/blog/${post.slug}` };
          const dateVal = post.updated_at || post.published_at || post.created_at;
          if (dateVal) routeObj.lastModified = new Date(dateVal);
          return routeObj;
        });
    }
  } catch (error) {
    console.error('Error fetching blog posts for sitemap:', error);
  }

  return [...staticRouteEntries, ...blogRoutes];
}

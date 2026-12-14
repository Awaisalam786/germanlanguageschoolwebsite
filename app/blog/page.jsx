import { supabase } from '../../src/lib/supabaseClient';
import Blog from '../../src/views/Blog';
import SchemaMarkup from '../../src/components/SchemaMarkup';
import { ORGANIZATION_ID } from '../../src/lib/seo';

export const revalidate = 60; // Revalidate cache every 60 seconds so new/edited posts show without a full redeploy

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://germanlearningschool.com/" },
    { "@type": "ListItem", "position": 2, "name": "Blog", "item": "https://germanlearningschool.com/blog" }
  ]
};

export default async function BlogPage() {
  const { data: posts } = await supabase
    .from('blog_posts')
    .select('*')
    .eq('status', 'Published')
    .order('created_at', { ascending: false });

  // Page-specific JSON-LD. The root layout already emits an EducationalOrganization
  // and WebSite node on every page; this Blog node gives this route its own,
  // correctly-typed entity, and lists every published post so Google has an extra
  // discovery path to each one (beyond the sitemap and in-page links).
  const blogSchema = {
    "@context": "https://schema.org",
    "@type": "Blog",
    "@id": "https://germanlearningschool.com/blog#blog",
    "url": "https://germanlearningschool.com/blog",
    "name": "German Learning Blog & Exam Tips",
    "isPartOf": { "@id": "https://germanlearningschool.com/#website" },
    "publisher": { "@id": ORGANIZATION_ID },
    "blogPost": (posts || []).slice(0, 30).map((post) => ({
      "@type": "BlogPosting",
      "headline": post.title,
      "url": `https://germanlearningschool.com/blog/${post.slug}`,
      "datePublished": post.created_at,
    })),
  };

  return (
    <>
      <SchemaMarkup schema={breadcrumbSchema} />
      <SchemaMarkup schema={blogSchema} />
      <Blog initialPosts={posts || []} />
    </>
  );
}

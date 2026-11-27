import BlogClientPage from './page.client'
import { absoluteUrl, publicAssetUrl } from '@/config/site'
import { staticPageMetadata } from '@/lib/page-copy/static-seo'
import { getBlogIndexCopy, getBlogPosts } from '@/content/blog/posts'
import { getSiteLocale } from '@/lib/site-locale'
// Import the type correctly assuming it might be exported, 
// or remove if the type definition is intended to be passed implicitly or duplicated.
// For now, let's assume the type definition is available/passed via BlogClientPage props.
// We will define the type locally here for clarity in data definition.

// Define the type here for clarity in the server component
interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  author: string;
  imageUrl: string;
  category: string;
}

export const metadata = staticPageMetadata('blog', '/blog')

const blogLocale = getSiteLocale()
const blogUi = getBlogIndexCopy(blogLocale)

const blogPosts: BlogPost[] = getBlogPosts(blogLocale)

// Generate JSON-LD structured data
const generateBlogSchema = (posts: BlogPost[]) => {
  const blogPostings = posts.map(post => ({
    '@type': 'BlogPosting',
    'headline': post.title,
    'url': absoluteUrl(`/blog/${post.slug}`),
    'image': publicAssetUrl(post.imageUrl),
    'datePublished': new Date(post.date).toISOString(),
    'author': {
      '@type': 'Person',
      'name': post.author
    },
    'description': post.excerpt
  }));

  return {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    'name': 'Salvador Ibiza Blog',
    'url': absoluteUrl('/blog'),
    'description': metadata.description,
    'blogPost': blogPostings
  };
};

export default function BlogPage() {
  const schema = generateBlogSchema(blogPosts);

  return (
    <>
      {/* Add JSON-LD Script for SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      {/* Render the client component, passing posts data */}
      <BlogClientPage posts={blogPosts} title={blogUi.title} intro={blogUi.intro} />
    </>
  );
} 
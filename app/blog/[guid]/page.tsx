import { getMediumPosts, getMediumPostByGuid } from '@/app/utils/medium';
import Navbar from '@/components/Navbar';
import DOMPurify from 'isomorphic-dompurify';
import { notFound } from 'next/navigation';

// Revalidate once per day (in seconds)
export const revalidate = 86400;

// Mark this page as statically generated
export const dynamic = 'force-static';

// Generate static pages for all blog posts at build time
export async function generateStaticParams() {
  // This will throw an error during build if posts can't be fetched
  const posts = await getMediumPosts();
  return posts.map((post) => ({
    guid: encodeURIComponent(post.guid),
  }));
}

interface BlogPostPageProps {
  params: {
    guid: string;
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  try {
    // This will throw an error if the post is not found
    const post = await getMediumPostByGuid(decodeURIComponent(params.guid));

    const publishDate = new Date(post.pubDate).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });

    // Extract first image from content if available
    const imgMatch = post.content.match(/<img[^>]+src="([^">]+)"/);
    const firstImage = imgMatch ? imgMatch[1] : "/images/blog-default-cover.jpg";

    // Clean and sanitize the content
    const sanitizedContent = DOMPurify.sanitize(post.content, {
      ADD_TAGS: ['iframe'],
      ADD_ATTR: ['allow', 'allowfullscreen', 'frameborder', 'scrolling'],
    });

    return (
      <main className="min-h-screen bg-[#f7fafd]">
        <Navbar />
        <article className="max-w-3xl mx-auto px-4 py-12">
          {/* Featured Image */}
          

          <header className="mb-8">
            <h1 className="text-3xl md:text-4xl font-bold mb-4">{post.title}</h1>
            <div className="flex items-center gap-4 text-gray-600">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-white font-semibold">
                  {post.creator[0].toUpperCase()}
                </div>
                <div>
                  <p className="font-medium">{post.creator}</p>
                  <p className="text-sm">{publishDate}</p>
                </div>
              </div>
              <div className="flex gap-2">
                {post.categories.map((category) => (
                  <span
                    key={category}
                    className="text-xs bg-gray-100 px-3 py-1 rounded-full"
                  >
                    {category}
                  </span>
                ))}
              </div>
            </div>
          </header>

          <div 
            className="prose prose-lg max-w-none prose-headings:text-gray-900 prose-p:text-gray-700 prose-a:text-blue-600 prose-strong:text-gray-900 prose-img:rounded-xl prose-img:shadow-lg"
            // biome-ignore lint/security/noDangerouslySetInnerHtml: Content is sanitized using DOMPurify with specific configuration
            dangerouslySetInnerHTML={{ __html: sanitizedContent }}
          />

          {/* Original Post Link */}
          <div className="mt-12 pt-8 border-t">
            <a
              href={post.link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 font-medium"
            >
              Read original post on Medium
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-label="External link"
                role="img"
              >
                <title>External link</title>
                <path d="M7 7h10v10" />
                <path d="M7 17 17 7" />
              </svg>
            </a>
          </div>
        </article>
      </main>
    );
  } catch (error) {
    notFound();
  }
} 
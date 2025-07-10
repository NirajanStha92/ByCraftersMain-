import Navbar from "@/components/Navbar";
import { getMediumPosts } from "../utils/medium";
import Link from "next/link";
import Image from "next/image";

// Revalidate once per day (in seconds)
export const revalidate = 86400;

// Mark this page as statically generated
export const dynamic = 'force-static';

// This will throw an error during build if posts can't be fetched
export default async function BlogPage() {
  // Fetch posts - this will throw an error if it fails
  const posts = await getMediumPosts();

  // Take first 2 posts as featured
  const featuredPosts = posts.slice(0, 2);
  const regularPosts = posts.slice(2);

  return (
    <main className="min-h-screen overflow-hidden bg-[#f7fafd]">
      <Navbar />
      <section className="max-w-7xl mx-auto px-4 pt-10 pb-20">
        <h2 className="text-2xl md:text-3xl font-semibold mb-8 mt-4">
          Our <span className="text-blue-600">Blogs.</span>
        </h2>

        {/* Blog Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Featured Blogs */}
          <div className="md:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6">
            {featuredPosts.map((post) => {
              const publishDate = new Date(post.pubDate).toLocaleDateString(
                "en-US",
                {
                  month: "short",
                  day: "numeric",
                },
              );

              // Extract first image from content if available
              const imgMatch = post.content.match(/<img[^>]+src="([^">]+)"/);
              const firstImage = imgMatch
                ? imgMatch[1]
                : "/images/blog-default-cover.jpg";

              return (
                <Link
                  href={`/blog/${encodeURIComponent(post.guid)}`}
                  key={post.guid}
                  className="relative rounded-2xl overflow-hidden shadow-lg h-80 flex flex-col justify-end group cursor-pointer"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={firstImage}
                    alt={post.title}
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-black/10 z-10" />
                  <div className="absolute top-4 left-4 z-20">
                    <span className="bg-green-100 text-green-700 text-xs font-semibold px-3 py-1 rounded-full">
                      FEATURED
                    </span>
                  </div>
                  <div className="relative z-20 p-6 text-white">
                    <h3 className="text-lg md:text-xl font-semibold mb-3 leading-tight">
                      {post.title}
                    </h3>
                    <div className="flex items-center gap-2 text-xs">
                      <div className="w-7 h-7 rounded-full bg-blue-600 flex items-center justify-center text-white font-semibold">
                        {post.creator[0].toUpperCase()}
                      </div>
                      <span>{post.creator}</span>
                      <span className="ml-2 text-green-400">
                        ✔ Verified writer
                      </span>
                      <span className="ml-auto">{publishDate}</span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>

          {/* Regular Blogs */}
          {regularPosts.map((post) => {
            const publishDate = new Date(post.pubDate).toLocaleDateString(
              "en-US",
              {
                month: "short",
                day: "numeric",
              },
            );

            // Extract first image from content if available
            const imgMatch = post.content.match(/<img[^>]+src="([^">]+)"/);
            const firstImage = imgMatch
              ? imgMatch[1]
              : "/images/blog-default-cover.jpg";

            return (
              <Link
                href={`/blog/${encodeURIComponent(post.guid)}`}
                key={post.guid}
                className="relative rounded-2xl overflow-hidden shadow-lg h-72 flex flex-col justify-end group cursor-pointer"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={firstImage}
                  alt={post.title}
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-black/10 z-10" />
                <div className="relative z-20 p-5 text-white">
                  <h3 className="text-base md:text-lg font-semibold mb-2 leading-tight">
                    {post.title}
                  </h3>
                  <div className="flex items-center gap-2 text-xs">
                    <div className="w-6 h-6 rounded-full bg-blue-600 flex items-center justify-center text-white font-semibold">
                      {post.creator[0].toUpperCase()}
                    </div>
                    <span>{post.creator}</span>
                    <span className="ml-2 text-green-400">
                      ✔ Verified writer
                    </span>
                    <span className="ml-auto">{publishDate}</span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </main>
  );
}

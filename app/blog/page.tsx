import Navbar from '@/components/Navbar'
import React from 'react'
import Image from 'next/image'

const blogs = [
  {
    id: 1,
    title: 'How to Choose the Right Website Design for Your Brand in 2025',
    author: 'Viola Manisa',
    avatar: '/avatar1.jpg',
    date: '02 May',
    image: '/blog1.jpg',
    featured: true,
  },
  {
    id: 2,
    title: 'Why Your Business Needs a Custom Mobile App (Not Just a Website)',
    author: 'Joshua William',
    avatar: '/avatar2.jpg',
    date: '02 May',
    image: '/blog2.jpg',
    featured: true,
  },
  {
    id: 3,
    title: 'Top 5 Ways AI Can Transform Small Businesses',
    author: 'Lina Hicks',
    avatar: '/avatar3.jpg',
    date: '02 May',
    image: '/blog3.jpg',
    featured: false,
  },
  {
    id: 4,
    title: 'SEO vs. Paid Ads: Which One Should You Focus On',
    author: 'Lina Hicks',
    avatar: '/avatar3.jpg',
    date: '02 May',
    image: '/blog4.jpg',
    featured: false,
  },
  {
    id: 5,
    title: 'The Process Behind a Successful Digital Solution',
    author: 'Lina Hicks',
    avatar: '/avatar3.jpg',
    date: '02 May',
    image: '/blog5.jpg',
    featured: false,
  },
]

const BlogPage = () => {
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
            {blogs.filter(b => b.featured).map(blog => (
              <div key={blog.id} className="relative rounded-2xl overflow-hidden shadow-lg h-80 flex flex-col justify-end group cursor-pointer">
                <Image src={blog.image} alt={blog.title} fill className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-300" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-black/10 z-10" />
                <div className="absolute top-4 left-4 z-20">
                  <span className="bg-green-100 text-green-700 text-xs font-semibold px-3 py-1 rounded-full">FEATURED</span>
                </div>
                <div className="relative z-20 p-6 text-white">
                  <h3 className="text-lg md:text-xl font-semibold mb-3 leading-tight">{blog.title}</h3>
                  <div className="flex items-center gap-2 text-xs">
                    <Image src={blog.avatar} alt={blog.author} width={28} height={28} className="rounded-full border-2 border-white" />
                    <span>{blog.author}</span>
                    <span className="ml-2 text-green-400">✔ Verified writer</span>
                    <span className="ml-auto">{blog.date}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
          {/* Regular Blogs */}
          {blogs.filter(b => !b.featured).map(blog => (
            <div key={blog.id} className="relative rounded-2xl overflow-hidden shadow-lg h-72 flex flex-col justify-end group cursor-pointer">
              <Image src={blog.image} alt={blog.title} fill className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-300" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-black/10 z-10" />
              <div className="relative z-20 p-5 text-white">
                <h3 className="text-base md:text-lg font-semibold mb-2 leading-tight">{blog.title}</h3>
                <div className="flex items-center gap-2 text-xs">
                  <Image src={blog.avatar} alt={blog.author} width={24} height={24} className="rounded-full border-2 border-white" />
                  <span>{blog.author}</span>
                  <span className="ml-2 text-green-400">✔ Verified writer</span>
                  <span className="ml-auto">{blog.date}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
        {/* Load More Button */}
        <div className="flex justify-center mt-10">
          {/** biome-ignore lint/a11y/useButtonType: <explanation> */}
          <button className="flex items-center gap-2 bg-blue-600 text-white px-8 py-2 rounded-full font-semibold shadow hover:bg-blue-700 transition">
            Load more <span className="w-3 h-3 bg-white rounded-full inline-block" />
          </button>
        </div>
      </section>
    </main>
  )
}

export default BlogPage

import React from 'react'
import Image from 'next/image'
const About = () => {
    const images = [
        { src: '/about-1.jpg', alt: 'Team member 1',className: '-mt-6 md:-mt-8 z-10' },
        { src: '/about-2.jpg', alt: 'Team collaboration',className: '' },
        { src: '/about-3.jpg', alt: 'Team member 2',className: '-mt-6 md:-mt-8 z-10' },
      ]
  return (
    <section className="bg-[#f7f9fb] w-full">
      <div className="max-w-7xl mx-auto  px-4 md:px-8 py-12 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.1fr] gap-10 items-center">
          {/* Left: Text */}
          <div className="w-full max-w-xl mx-auto lg:mx-0 text-left">
            <h2 className="text-3xl md:text-5xl font-extrabold mb-6 text-gray-900 leading-tight">
              About <span className="text-blue-600 font-extrabold">US.</span>
            </h2>
            <p className="text-gray-600 mb-3 text-base md:text-lg font-medium">
              At Bycrafters, we set out with a clear vision: to simplify digital transformation for small businesses.
            </p>
            <p className="text-gray-600 mb-3 text-base md:text-lg font-medium">
              We recognize that every business is unique, with its own set of challenges and growth opportunities. That's why we craft tailored digital solutions—from websites and apps to AI integration and marketing—that meet your specific needs and unlock real potential.
            </p>
            <p className="text-gray-600 text-base md:text-lg font-medium">
              Our tight-knit team of four dedicated experts brings creativity, precision, and collaboration to every project. We value transparency and long-term partnerships over transactions, working not just for our clients but with them to drive meaningful, measurable results.
            </p>
          </div>
          {/* Right: Images */}
          <div className="flex flex-col gap-6 items-center lg:items-end w-full max-lg:max-w-[550px]  mx-auto lg:mx-0">
            <div className="relative w-full flex flex-row gap-6">
              {/* Top image */}
              {images.map((items)=>
              <div key={items.alt}  className={`rounded-2xl overflow-hidden shadow-md w-full h-[180px]  md:h-[290px] lg:h-[380px] ${items.className}`}>
                <Image
                  src={items.src}
                  alt={items.alt}
                  width={600}
                  height={280}
                  className="object-cover w-full h-full"
                />
              </div>)}
              
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
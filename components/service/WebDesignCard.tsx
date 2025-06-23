import React from 'react'
import { FaCss3Alt, FaHtml5, FaJs, FaReact } from 'react-icons/fa'
import Image from 'next/image'

const WebDesignCard = () => {
  return (
    <>
      <div className="w-[90vw] xl:w-[85vw] p-8 lg:p-12 mb-20">
        <div className="flex flex-col lg:flex-row items-start gap-8 lg:gap-20">
          <div className="flex-1 lg:pr-8">
            <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-4">Website Design & Development</h3>
            <p className="text-lg sm:text-xl text-blue-600 font-semibold mb-4">Crafted for Performance. Designed for Impact.</p>
            <p className="text-base sm:text-lg text-gray-600 mb-8 leading-relaxed">
              We design and develop websites that are not only visually stunning but also optimized for speed, SEO, and user experience. Whether it's a portfolio, e-commerce, or corporate site, our team ensures every click counts.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
              <div className="flex items-center space-x-2 text-gray-700">
                <span className="w-2 h-2 bg-blue-600 rounded-full"></span>
                <span className="text-base sm:text-lg">Responsive Design</span>
              </div>
              <div className="flex items-center space-x-2 text-gray-700">
                <span className="w-2 h-2 bg-blue-600 rounded-full"></span>
                <span className="text-base sm:text-lg">CMS Integration</span>
              </div>
              <div className="flex items-center space-x-2 text-gray-700">
                <span className="w-2 h-2 bg-blue-600 rounded-full"></span>
                <span className="text-base sm:text-lg">SEO Optimization</span>
              </div>
              <div className="flex items-center space-x-2 text-gray-700">
                <span className="w-2 h-2 bg-blue-600 rounded-full"></span>
                <span className="text-base sm:text-lg">E-commerce Solutions</span>
              </div>
            </div>
            <div className="flex flex-wrap gap-3">
              <span className="bg-blue-50 border border-blue-100 px-4 py-2 rounded-full flex items-center text-sm font-medium">
                <FaJs className="text-yellow-400 mr-2 text-xl" />JS
              </span>
              <span className="bg-blue-50 border border-blue-100 px-4 py-2 rounded-full flex items-center text-sm font-medium">
                <FaCss3Alt className="text-blue-500 mr-2 text-xl" />CSS
              </span>
              <span className="bg-blue-50 border border-blue-100 px-4 py-2 rounded-full flex items-center text-sm font-medium">
                <FaHtml5 className="text-orange-500 mr-2 text-xl" />HTML
              </span>
              <span className="bg-blue-50 border border-blue-100 px-4 py-2 rounded-full flex items-center text-sm font-medium">
                <FaReact className="text-cyan-500 mr-2 text-xl" />React
              </span>
            </div>
          </div>
          <div className="w-full lg:w-[45%]">
            <div className="relative w-full h-[300px] sm:h-[400px] lg:h-[480px] rounded-2xl overflow-hidden shadow-2xl">
              <Image 
                src="/Mask group-4.png" 
                alt="Web Development" 
                fill 
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 45vw"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default WebDesignCard

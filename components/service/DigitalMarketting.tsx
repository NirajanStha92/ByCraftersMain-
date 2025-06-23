import React from 'react'
import Image from 'next/image'

const DigitalMarketting = () => {
  return (
    <>
      <div className="w-[90vw] xl:w-[85vw] bg-[#D9D9D942] rounded-[2rem] shadow-2xl border border-blue-100 p-8 lg:p-12">
          <div className="flex flex-col lg:flex-row-reverse items-center gap-12 lg:gap-20">
            <div className="flex-1 lg:pl-8">
              <h3 className="text-3xl lg:text-4xl font-bold mb-4">Digital Marketing</h3>
              <p className="text-xl text-blue-600 font-semibold mb-4">Reach, Engage, and Convert Smarter</p>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                We help your brand get noticed with strategic digital marketing that combines creativity and data. From organic growth to paid campaigns, we manage it all.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex items-center space-x-2 text-gray-700">
                  <span className="w-2 h-2 bg-blue-600 rounded-full"></span>
                  <span className="text-lg">SEO & Content Strategy</span>
                </div>
                <div className="flex items-center space-x-2 text-gray-700">
                  <span className="w-2 h-2 bg-blue-600 rounded-full"></span>
                  <span className="text-lg">Social Media Management</span>
                </div>
                <div className="flex items-center space-x-2 text-gray-700">
                  <span className="w-2 h-2 bg-blue-600 rounded-full"></span>
                  <span className="text-lg">Performance Marketing</span>
                </div>
                <div className="flex items-center space-x-2 text-gray-700">
                  <span className="w-2 h-2 bg-blue-600 rounded-full"></span>
                  <span className="text-lg">Analytics & Tracking</span>
                </div>
              </div>
            </div>
            <div className="w-full lg:w-[45%]">
              <div className="relative w-full h-[300px] lg:h-[400px] rounded-2xl overflow-hidden shadow-2xl">
                <Image 
                  src="/service-3.png" 
                  alt="Digital Marketing" 
                  fill
                  sizes="(max-width: 768px) 100vw, 45vw"
                  priority
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
              </div>
            </div>
          </div>
        </div>
    </>
  )
}

export default DigitalMarketting

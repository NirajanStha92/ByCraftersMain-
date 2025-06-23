import React from 'react'
import Image from 'next/image'

const ServiceHero = () => {
  return (
    <section className="relative w-full min-h-[80vh] md:min-h-screen flex items-center justify-center py-10 md:py-10">
      <div className="absolute inset-0 bg-gradient-to-br via-transparent opacity-50" />
      <div className="w-[90vw] xl:w-[85vw] min-h-[500px] md:h-[70vh] rounded-[2rem] shadow-2xl bg-white overflow-hidden border flex flex-col md:flex-row items-stretch relative z-10 rounded-br-[10rem]">
        {/* Text Side */}
        <div className="w-full md:w-1/2 bg-gradient-to-br from-blue-600 to-blue-700 p-6 sm:p-8 md:p-12 lg:p-16 flex flex-col justify-center relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('/pattern.png')] opacity-10" />
          <div className="relative z-10">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold text-white mb-4 md:mb-6 leading-tight">
              Digital Solutions<br />That Drive Impact
            </h2>
            <p className="text-lg sm:text-xl lg:text-2xl text-blue-100 mb-6 md:mb-8 leading-relaxed">
              We craft powerful websites, apps, and digital strategies that elevate your brand, boost engagement, and solve real-world problems.
            </p>
            <button className="bg-white text-blue-600 text-base sm:text-lg font-semibold px-6 sm:px-8 py-2.5 sm:py-3 rounded-full shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300">
              Explore our services
            </button>
          </div>
        </div>
        {/* Image Side */}
        <div className="w-full h-[300px] sm:h-[400px] md:h-auto md:w-1/2 relative">
          <Image 
            src="/service-first.png" 
            alt="Digital Solutions" 
            fill 
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 50vw"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
        </div>
      </div>
    </section>
  )
}

export default ServiceHero

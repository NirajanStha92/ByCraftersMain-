import Link from 'next/link'
import React from 'react'

const features = [
  'Dashboards',
  'Real-time Collaboration',
  'Task Management',
  'Agile Workflow',
  'Resource Allocation',
]

const floatingLabels = [
  { text: 'Innovation', style: 'left-16 top-8' },
  { text: 'Creation', style: 'left-4 bottom-40' },
  { text: 'Creativity', style: 'right-16 top-8' },
  { text: 'Perspective', style: 'right-4 bottom-40' },
]

const Hero = () => {
  return (
    <section className="relative w-full flex justify-center items-center  min-h-[80vh] pt-8 pb-12 px-2">
      {/* Dotted background and rounded container */}
      <div className="relative w-full max-w-6xl mx-auto bg-white rounded-[2.5rem] px-2 sm:px-8 py-12 flex flex-col items-center overflow-visible" style={{ minHeight: '520px' }}>
        {/* Dotted pattern overlay */}
        <div className="absolute inset-0 pointer-events-none rounded-[2.5rem]" style={{ backgroundImage: 'radial-gradient(rgba(0,0,0,0.025) 1px, transparent 1px)', backgroundSize: '12px 12px', zIndex: 0 }} />
        {/* Floating labels */}
        {floatingLabels.map((label, i) => (
          <div
            key={label.text}
            className={`hidden md:flex absolute ${label.style} items-center z-10`}
            style={{
              fontSize: '0.92rem',
              fontWeight: 700,
              letterSpacing: '0.01em',
            }}
          >
            <span className="bg-[#fffd8d] text-black px-4 py-1 rounded-lg relative flex items-center shadow-lg text-xs md:text-sm">
              {label.text}
              <span className="ml-2 w-0 h-0 border-t-4 border-b-4 border-l-6 border-t-transparent border-b-transparent border-l-blue-500" />
            </span>
          </div>
        ))}
        {/* Main content */}
        <div className="relative z-10 flex flex-col items-center text-center mt-8 mb-8 w-full px-2 sm:px-0">
          <h1 className="text-[2.1rem] sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 leading-tight mb-5 tracking-tight" style={{lineHeight:1.13}}>
            Transform your ideas into<br className="hidden sm:block" />
            Reality with <span className="text-blue-600 font-extrabold">Bycrafters.</span>
          </h1>
          <p className="text-gray-500 max-w-2xl mx-auto mb-10 text-base sm:text-lg font-medium">
            Empowering small businesses with custom websites, apps, and AI-driven solutions — crafted to elevate your digital presence and fuel growth.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 mb-10 justify-center w-full">
            <Link href={"/contact"}><button className="bg-blue-600 text-white font-semibold px-8 py-2.5 rounded-full shadow-md hover:bg-blue-700 transition text-base min-w-[140px]">
              Contact Us
            </button></Link>
            <Link href={"/services"}>
            <button className="bg-white text-blue-600 border border-blue-600 font-semibold px-8 py-2.5 rounded-full shadow-md hover:bg-blue-50 transition text-base flex items-center justify-center gap-2 min-w-[150px]">
              View Services
              <span className="inline-flex w-6 h-6 bg-blue-600 rounded-full items-center justify-center ml-1">
                <svg width="16" height="16" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M4 7H10M10 7L7 4M10 7L7 10" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </span>
            </button></Link>
            
          </div>
        </div>
        {/* Features row */}
        <div className="relative z-10 flex flex-wrap justify-center gap-3 mt-2 px-2">
          {features.map((feature) => (
            <span key={feature} className="bg-[#f7f8fa] border border-[#e3e8ee] rounded-full px-5 py-2 text-sm text-gray-700 font-semibold shadow-sm min-w-[140px] text-center">
              {feature}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Hero
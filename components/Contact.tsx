import React from 'react'
import Image from 'next/image'

const Contact = () => {
  return (
    <section id="contact" className="bg-[#f7f9fb] py-16 md:py-24 relative overflow-hidden w-full">
      {/* Background Images */}
      <div className="absolute left-0 bottom-0 z-0 opacity-30 w-[260px] md:w-[340px] pointer-events-none select-none">
        <Image
          src="/getintouch.png"
          alt="Get in touch swirl left"
          width={340}
          height={340}
          className="w-full h-auto"
        />
      </div>
      <div className="absolute right-0 top-0 z-0 opacity-30 w-[180px] md:w-[240px] pointer-events-none select-none">
        <Image
          src="/getintouch1.png"
          alt="Get in touch swirl right"
          width={240}
          height={240}
          className="w-full h-auto"
        />
      </div>
      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
        <h2 className="text-3xl md:text-5xl font-extrabold text-center mb-12 text-gray-900">
          Let's <span className="text-blue-600 font-extrabold">Get in Touch</span>
        </h2>
        <div className="max-w-xl mx-auto">
          <form>
            <div className="mb-6">
              <label htmlFor="email" className="block text-sm font-bold text-gray-800 mb-1">
                email
              </label>
              <input
                type="email"
                id="email"
                placeholder="example@email.com"
                className="w-full px-4 py-3 border border-[#e3e8ee] rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900 font-medium"
              />
            </div>
            <div className="mb-6">
              <label htmlFor="name" className="block text-sm font-bold text-gray-800 mb-1">
                name
              </label>
              <input
                type="text"
                id="name"
                placeholder="full name"
                className="w-full px-4 py-3 border border-[#e3e8ee] rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900 font-medium"
              />
            </div>
            <div className="mb-6">
              <label htmlFor="message" className="block text-sm font-bold text-gray-800 mb-1">
                message
              </label>
              <textarea
                id="message"
                rows={5}
                placeholder="write your message..."
                className="w-full px-4 py-3 border border-[#e3e8ee] rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900 font-medium"
              ></textarea>
            </div>
            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-4 rounded-full transition-colors text-base md:text-lg shadow-md"
            >
              Get in Touch
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}

export default Contact
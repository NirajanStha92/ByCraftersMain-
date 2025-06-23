import Navbar from '@/components/Navbar'
import React from 'react'
import Image from 'next/image'
import Footer from '@/components/Footer'

const ContactPage = () => {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      {/* Hero Section with Background */}
      <section className="relative w-full min-h-[70vh] flex items-center justify-center px-4 bg-gradient-to-b from-[#1D7BF6] to-white to-50%">
        {/* Background Image Container - Top Half */}
        <div className="absolute top-0 left-0 right-0 h-1/2 overflow-hidden">
          <Image 
            src="/contact-us.jpg" 
            alt="Contact background" 
            fill 
            className="object-cover brightness-50"
            priority
          />
        </div>

        {/* Contact Card */}
        <div className="relative z-10 w-full max-w-[440px] bg-white rounded-[32px] p-8 shadow-lg">
          <h1 className="text-[28px] font-semibold mb-7">
            Contact <span className="text-[#1D7BF6]">Us.</span>
          </h1>

          <form className="space-y-5">
            {/* Company Input */}
            <div>
              <input 
                type="text" 
                placeholder="Company Name" 
                className="w-full h-12 px-5 rounded-2xl border border-[#E5E7EB] text-sm focus:outline-none focus:border-[#1D7BF6] transition-colors placeholder-[#9CA3AF]"
              />
            </div>

            {/* Email Input */}
            <div>
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="w-full h-12 px-5 rounded-2xl border border-[#E5E7EB] text-sm focus:outline-none focus:border-[#1D7BF6] transition-colors placeholder-[#9CA3AF]"
              />
            </div>

            {/* Phone Input */}
            <div>
              <input 
                type="tel" 
                placeholder="Phone Number" 
                className="w-full h-12 px-5 rounded-2xl border border-[#E5E7EB] text-sm focus:outline-none focus:border-[#1D7BF6] transition-colors placeholder-[#9CA3AF]"
              />
            </div>

            {/* Terms Checkbox */}
            <div className="flex items-start gap-3 mt-2">
              <input 
                type="checkbox" 
                id="terms" 
                className="mt-1 h-4 w-4 rounded border-gray-300 text-[#1D7BF6] focus:ring-[#1D7BF6] cursor-pointer"
              />
              <label htmlFor="terms" className="text-xs text-[#6B7280] leading-5">
                By submitting this form you agree to our{' '}
                <a href="#" className="text-[#1D7BF6]">terms and conditions</a>
                {' '}and{' '}
                <a href="#" className="text-[#1D7BF6]">privacy policy</a>
              </label>
            </div>

            {/* Submit Button */}
            <button 
              type="submit" 
              className="w-full bg-[#1D7BF6] text-white text-sm font-medium h-12 rounded-2xl hover:bg-[#1A6FE0] transition-colors mt-2"
            >
              Submit
            </button>
          </form>
        </div>
      </section>
      <Footer/>
    </main>
  )
}

export default ContactPage

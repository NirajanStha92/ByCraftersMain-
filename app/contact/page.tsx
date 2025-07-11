'use client'
// biome-ignore assist/source/organizeImports: <explanation>
import Navbar from '@/components/Navbar'
import type React from 'react'
import { useState } from 'react'
import Image from 'next/image'
import Footer from '@/components/Footer'

const ContactPage = () => {
  const [form, setForm] = useState({
      name: "",
      email: "",
      message: "",
      service: "",
      phoneNumber: "",
    });
  
    const [loading, setLoading] = useState(false);
  
    const handleChange = (e: any) => {
      setForm({ ...form, [e.target.name]: e.target.value });
    };
  
    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
      // console.log(form);
      e.preventDefault();
      setLoading(true);
  
      try {
        const response = await fetch("/api/contact", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(form),
        });
        console.log("the response is", response);
        if (response.ok) {
          const data = await response.json();
          setForm({
            name: "",
            email: "",
            message: "",
            service: "",
            phoneNumber: "",
          });
          alert(data.message);
        } else {
          const data = await response.json();
          alert(data.message);
        }
      } catch (error) {
        alert("An error occurred while sending the email");
      } finally {
        setLoading(false);
      }
    };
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

          <form className="space-y-5" onSubmit={handleSubmit}>
            {/* Company Input */}
            <div>
              <input 
                type="text" 
                name='name'
                value={form.name}
                onChange={handleChange}
                placeholder="Company Name" 
                className="w-full h-12 px-5 rounded-2xl border border-[#E5E7EB] text-sm focus:outline-none focus:border-[#1D7BF6] transition-colors placeholder-[#9CA3AF]"
              />
            </div>

            {/* Email Input */}
            <div>
              <input 
                type="email" 
                name='email'
                value={form.email}
                onChange={handleChange}
                placeholder="Enter your email" 
                className="w-full h-12 px-5 rounded-2xl border border-[#E5E7EB] text-sm focus:outline-none focus:border-[#1D7BF6] transition-colors placeholder-[#9CA3AF]"
              />
            </div>

            {/* Phone Input */}
            <div>
              <input 
                type="tel" 
                name='phoneNumber'
                value={form.phoneNumber}
                onChange={handleChange}
                placeholder="Phone Number" 
                className="w-full h-12 px-5 rounded-2xl border border-[#E5E7EB] text-sm focus:outline-none focus:border-[#1D7BF6] transition-colors placeholder-[#9CA3AF]"
              />
            </div>

            {/* Terms Checkbox */}
            <div className="flex items-start gap-3 mt-2">
             
              <label htmlFor="terms" className="text-xs text-[#6B7280] leading-5">
                By submitting this form you agree to our{' '}
                {/** biome-ignore lint/a11y/useValidAnchor: <explanation> */}
                <a href="#" className="text-[#1D7BF6]">terms and conditions</a>
                {' '}and{' '}
                {/** biome-ignore lint/a11y/useValidAnchor: <explanation> */}
                <a href="#" className="text-[#1D7BF6]">privacy policy</a>
              </label>
            </div>

            {/* Submit Button */}
            <button 
              type="submit" 
              className="w-full bg-[#1D7BF6] text-white text-sm font-medium h-12 rounded-2xl hover:bg-[#1A6FE0] transition-colors mt-2"
            >
              {loading ? "Sending..." : "Submit"}
            </button>
          </form>
        </div>
      </section>
      <Footer/>
    </main>
  )
}

export default ContactPage

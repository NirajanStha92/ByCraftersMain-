import { Instagram, Linkedin, Globe } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

const Footer = () => {
  return (
    <footer className="bg-[#f7f9fb] pt-16 pb-0 border-t border-[#e3e8ee] w-full">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8 mb-0 md:mb-0 items-start">
          {/* Left: Logo and text */}
          <div className="flex flex-col items-start">
            <Link href="/" className="flex items-center mb-4">
              <Image src="/logo.png" alt="ByCrafters Logo" width={200} height={200} />
            </Link>
            <p className="text-gray-600 text-sm mb-0 max-w-xs">
              Ready to elevate your online presence? Contact us today to discuss your project and discover how we can bring your vision to life.
            </p>
          </div>
          {/* Middle: Services */}
          <div className="flex flex-col items-start">
            <h3 className="font-semibold mb-3 text-gray-900">Services</h3>
            <ul className="space-y-2">
              <li><Link href="#" className="text-gray-600 text-sm hover:text-blue-600">Web Design & Development</Link></li>
              <li><Link href="#" className="text-gray-600 text-sm hover:text-blue-600">UI/UX Design</Link></li>
              <li><Link href="#" className="text-gray-600 text-sm hover:text-blue-600">AI Integration</Link></li>
              <li><Link href="#" className="text-gray-600 text-sm hover:text-blue-600">Digital Marketing</Link></li>
              <li><Link href="#" className="text-gray-600 text-sm hover:text-blue-600">Custom Digital Solution</Link></li>
            </ul>
          </div>
          {/* Right: Business Features + Socials */}
          <div className="flex flex-col items-start">
            <h3 className="font-semibold mb-3 text-gray-900">Business Features</h3>
            <ul className="space-y-2 mb-4">
              <li><Link href="#" className="text-gray-600 text-sm hover:text-blue-600">Data-Based Chatbot Training</Link></li>
              <li><Link href="#" className="text-gray-600 text-sm hover:text-blue-600">Model Fine-Tuning</Link></li>
              <li><Link href="#" className="text-gray-600 text-sm hover:text-blue-600">Sales & Customer Service Smart Agents</Link></li>
            </ul>
            <div className="flex space-x-3 mt-2">
              <Link href="#" aria-label="Instagram" className="h-8 w-8 rounded-full border border-gray-300 flex items-center justify-center bg-white hover:bg-blue-50 transition">
                <Instagram className="h-4 w-4 text-gray-600" />
              </Link>
              <Link href="#" aria-label="LinkedIn" className="h-8 w-8 rounded-full border border-gray-300 flex items-center justify-center bg-white hover:bg-blue-50 transition">
                <Linkedin className="h-4 w-4 text-gray-600" />
              </Link>
              <Link href="#" aria-label="Twitter" className="h-8 w-8 rounded-full border border-gray-300 flex items-center justify-center bg-white hover:bg-blue-50 transition">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4 text-gray-600"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path></svg>
              </Link>
              <Link href="#" aria-label="Globe" className="h-8 w-8 rounded-full border border-gray-300 flex items-center justify-center bg-white hover:bg-blue-50 transition">
                <Globe className="h-4 w-4 text-gray-600" />
              </Link>
            </div>
          </div>
        </div>
      </div>
      {/* Bottom bar */}
      <div className="bg-blue-600 mt-12">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-4 flex flex-col md:flex-row justify-between items-center">
          <p className="text-white text-sm font-bold mb-2 md:mb-0">© 2025 ByCrafters. All rights reserved.</p>
          <div className="flex space-x-6">
            <Link href="#" className="text-white text-sm hover:underline">Privacy Policy</Link>
            <Link href="#" className="text-white text-sm hover:underline">Terms of Service</Link>
            <Link href="#" className="text-white text-sm hover:underline">Cookie Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
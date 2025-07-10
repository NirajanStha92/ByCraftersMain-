'use client'
import { Facebook, Instagram, Linkedin, Menu, PhoneCall } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false)
  const pathname = usePathname()

  return (
    <>
      {/* Background */}
      <div className="fixed top-0 left-0 w-full z-50 bg-transparent h-20 flex items-center justify-center">
        {/* Centered Container */}
        <div className="w-full max-w-5xl mx-auto px-2 sm:px-4">
          <div className="relative flex items-center justify-between bg-white rounded-full border border-blue-400 shadow-md py-2 px-4 md:px-8" style={{ minHeight: '64px' }}>
            {/* Logo */}
            <Link href="/" className="flex items-center">
              <Image src="/logo.png" alt="logo" width={100} height={100} />
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center space-x-2 lg:space-x-6 mx-4">
              {[
                { name: "Home", path: "/" },
                { name: "Services", path: "/services" },
                // { name: "Works", path: "/works" },
                { name: "Blog", path: "/blog" },
                { name: "Contact", path: "/contact" }
              ].map((item) => (
                <Link
                  key={item.name}
                  href={item.path}
                  className={`font-medium px-4 py-1 rounded-full ${
                    pathname === item.path ? 'text-gray-800 bg-gray-100 border border-gray-200 shadow-inner' : 'hover:bg-gray-100 transition'
                  }`}
                >
                  {item.name}
                </Link>
              ))}
            </nav>

            {/* Social Icons */}
            <div className="hidden md:flex items-center space-x-4 ml-4">
              <Link href="https://www.instagram.com/_bycrafters/" aria-label="Instagram" target='_blank'>
                <Instagram className="h-5 w-5 text-gray-600" />
              </Link>
              <Link href="tel:+19166629684" aria-label="WhatsApp">
                <PhoneCall className="h-5 w-5 text-gray-600" />
              </Link>
              <Link href="https://www.linkedin.com/in/bycrafters-tech-031841372" target='_blank' aria-label="LinkedIn">
                <Linkedin className="h-5 w-5 text-gray-600" />
              </Link>
              <Link href="https://www.facebook.com/people/ByCrafters-Tech/61577695512927/" target='_blank' aria-label="facebook">
                <Facebook className="h-5 w-5 text-gray-600" />
              </Link>
            </div>

            {/* Hamburger for Mobile */}
            {/** biome-ignore lint/a11y/useButtonType: <explanation> */}
            <button className="md:hidden flex items-center ml-2" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Open menu">
              <Menu className="h-7 w-7 text-gray-700" />
            </button>

            {/* Mobile Menu */}
            {mobileOpen && (
              <div className="absolute top-16 right-0 w-56 bg-white rounded-xl shadow-lg border border-blue-200 flex flex-col items-start p-4 space-y-2 md:hidden z-50">
                <Link href="/" className={`font-medium px-4 py-2 rounded-full w-full text-left ${
                  pathname === '/' ? 'text-gray-800 bg-gray-100 border border-gray-200 shadow-inner' : 'text-gray-500 hover:bg-gray-100'
                }`}>Home</Link>
                <Link href="/services" className={`font-medium px-4 py-2 rounded-full w-full text-left ${
                  pathname === '/services' ? 'text-gray-800 bg-gray-100 border border-gray-200 shadow-inner' : 'text-gray-500 hover:bg-gray-100'
                }`}>Services</Link>
                {/* <Link href="/works" className={`font-medium px-4 py-2 rounded-full w-full text-left ${
                  pathname === '/works' ? 'text-gray-800 bg-gray-100 border border-gray-200 shadow-inner' : 'text-gray-500 hover:bg-gray-100'
                }`}>Works</Link> */}
                <Link href="/blog" className={`font-medium px-4 py-2 rounded-full w-full text-left ${
                  pathname === '/blog' ? 'text-gray-800 bg-gray-100 border border-gray-200 shadow-inner' : 'text-gray-500 hover:bg-gray-100'
                }`}>Blog</Link>
                <Link href="/contact" className={`font-medium px-4 py-2 rounded-full w-full text-left ${
                  pathname === '/contact' ? 'text-gray-800 bg-gray-100 border border-gray-200 shadow-inner' : 'text-gray-500 hover:bg-gray-100'
                }`}>Contact Us</Link>
                <div className="flex items-center space-x-4 pt-2 border-t w-full mt-2">
                  {/* <Link href="https://www.instagram.com/_bycrafters" target='_blank' aria-label="Instagram">
                    <Instagram className="h-5 w-5 text-gray-600" />
                  </Link>
                  <Link href="tel:+19166629684" target='_blank' aria-label="WhatsApp">
                    <PhoneCall className="h-5 w-5 text-gray-600" />
                  </Link>
                  <Link href="https://www.linkedin.com/in/bycrafters-tech-031841372" target='_blank' aria-label="LinkedIn">
                    <Linkedin className="h-5 w-5 text-gray-600" />
                  </Link> */}
                  <Link 
                    href="https://www.instagram.com/_bycrafters" 
                    target='_blank' 
                    aria-label="Instagram"
                    className="p-3 hover:bg-gray-100 rounded-xl transition"
                  >
                    <Instagram className="h-6 w-6 text-gray-600" />
                  </Link>
                  <Link 
                    href="tel:+19166629684" 
                    aria-label="WhatsApp"
                    className="p-3 hover:bg-gray-100 rounded-xl transition"
                  >
                    <PhoneCall className="h-6 w-6 text-gray-600" />
                  </Link>
                  <Link 
                    href="https://www.linkedin.com/in/bycrafters-tech-031841372" 
                    target='_blank' 
                    aria-label="LinkedIn"
                    className="p-3 hover:bg-gray-100 rounded-xl transition"
                  >
                    <Linkedin className="h-6 w-6 text-gray-600" />
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
      {/* Spacer for fixed navbar */}
      <div className="h-20" />
    </>
  )
}

export default Navbar
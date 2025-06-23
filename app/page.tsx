

import Navbar from "@/components/Navbar"
import Hero from "@/components/Hero"
import About from "@/components/About"
import Services from "@/components/Services"
import Whychooseus from "@/components/Whychooseus"
import Team from "@/components/Team"
import FAQ from "@/components/FAQ"
import Contact from "@/components/Contact"
import Footer from "@/components/Footer"

export default function Home() {
  return (
    <main className="min-h-screen  overflow-hidden">
      <div className="mx-auto  min-h-screen">
        {/* Header/Navigation */}
        <Navbar />

        {/* Hero Section - 100vh */}
        <Hero/>

        {/* About Us Section */}
        <About/>

        {/* Services Section */}
       <Services/>

        {/* Why Choose Us Section */}
        <Whychooseus/>

        {/* Team Section */}
       <Team/>

        {/* FAQ Section */}
        <FAQ/>

        {/* Contact Section */}
        <Contact/>

        {/* Footer */}
        <Footer/>
      </div>
    </main>
  )
}

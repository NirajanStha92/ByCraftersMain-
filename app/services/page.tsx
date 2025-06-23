import Navbar from '@/components/Navbar'
import ServiceHero from '@/components/service/ServiceHero'
import WebDesignCard from '@/components/service/WebDesignCard'
import AppDesignDevelopment from '@/components/service/AppDesignDevelopment'
import AiIntegration from '@/components/service/AiIntegration'
import DigitalMarketting from '@/components/service/DigitalMarketting'
import Whychooseus from '@/components/Whychooseus'
import FAQ from '@/components/FAQ'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'

const ServicePage = () => {
  return (
    <main className="min-h-screen overflow-x-hidden bg-gradient-to-b  bg-white">
      <Navbar />
      <ServiceHero/>      
      {/* Hero Section */}
      

      {/* Services Section */}
      <section className="w-full min-h-screen flex flex-col items-center justify-center py-20 px-4">
        <h2 className="text-4xl lg:text-5xl font-bold text-center mb-4">
          Our <span className="text-blue-600">Services</span>
        </h2>
        <p className="text-xl text-gray-600 text-center mb-16 max-w-3xl">
          Transforming ideas into digital excellence with our comprehensive suite of services
        </p>

        {/* Website Design Card */}
        <WebDesignCard/>

        {/* App Development Card */}
        <AppDesignDevelopment/>

        {/* AI Integration Card */}
        <AiIntegration/>

        {/* Digital Marketing Card */}
        <DigitalMarketting/>
        <Whychooseus/>
        <FAQ/>
        <Contact/>
        <Footer/>
      </section>
    </main>
  )
}

export default ServicePage


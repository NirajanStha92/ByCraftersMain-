import React from 'react'
import Image from 'next/image'
import { Database, Layers, LineChart, Monitor, Smartphone, Users } from 'lucide-react'

const services = [
  {
    icon: <Monitor className="h-6 w-6 text-gray-800" />, 
    title: 'Website Design & Development',
    desc: 'We build fast, responsive websites that reflect your brand and drive results.',
  },
  {
    icon: <Smartphone className="h-6 w-6 text-gray-800" />,
    title: 'App Design & Development',
    desc: 'Custom mobile and web apps designed for smooth performance and great user experience.',
  },
  {
    icon: <Database className="h-6 w-6 text-gray-800" />,
    title: 'AI Integration',
    desc: 'Automate, personalize, and grow with smart AI solutions built for your business.',
  },
  {
    icon: <Users className="h-6 w-6 text-gray-800" />,
    title: 'End-to-End Support',
    desc: 'From idea to launch, we guide your digital journey every step of the way.'
  },
]

const bottomServices = [
  {
    icon: <Layers className="h-6 w-6 text-gray-800" />,
    title: 'Custom Digital Solutions',
    desc: 'Unique tools and platforms built to solve your specific business needs.',
    image: '/service1.jpg',
    imageAlt: 'Team working on custom solutions',
  },
  {
    icon: <LineChart className="h-6 w-6 text-gray-800" />,
    title: 'Digital Marketing',
    desc: 'Boost visibility and reach the right audience with targeted digital strategies.',
    image: '/digital-solutions.jpg',
    imageAlt: 'Digital marketing team',
  },
]

const Services = () => {
  return (
    <section id="services" className="bg-[#f7f9fb] py-16 md:py-24 w-full">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <h2 className="text-3xl md:text-5xl font-extrabold mb-14 text-left text-gray-900">
          Our <span className="text-blue-600 font-extrabold">Services.</span>
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">
          {/* Top row: 4 single cards */}
          {services.map((service, i) => (
            <div key={service.title} className="bg-white rounded-2xl border border-[#e3e8ee] shadow-sm hover:shadow-md transition-shadow p-7 flex flex-col h-full min-h-[210px] relative">
              <div className="mb-4">{service.icon}</div>
              <h3 className="text-lg font-semibold mb-2 text-gray-900">{service.title}</h3>
              <p className="text-gray-600 text-sm font-medium mb-0">
                {service.desc}
              </p>
              
            </div>
          ))}
          {/* Bottom row: 2 wide cards, each spans 2 columns */}
          {bottomServices.map((service, i) => (
            <div key={service.title} className="bg-white rounded-2xl border border-[#e3e8ee] shadow-sm hover:shadow-md transition-shadow p-7 flex flex-col sm:flex-row items-stretch lg:col-span-2 col-span-1 min-h-[210px]">
              <div className="flex-1 flex flex-col justify-center">
                <div className="mb-4">{service.icon}</div>
                <h3 className="text-lg font-semibold mb-2 text-gray-900">{service.title}</h3>
                <p className="text-gray-600 text-sm font-medium mb-0">
                  {service.desc}
                </p>
              </div>
              {service.image && <div className="flex-1 flex items-center justify-center mt-5 sm:mt-0 sm:ml-6">
                <div className="rounded-xl overflow-hidden w-full h-[110px] sm:w-[180px] sm:h-[120px] md:w-[220px] md:h-[140px] lg:w-[260px] lg:h-[160px]">
                  <Image
                    src={service.image}
                    alt={service.imageAlt}
                    width={260}
                    height={160}
                    className="object-cover w-full h-full"
                  />
                </div>
              </div>}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Services
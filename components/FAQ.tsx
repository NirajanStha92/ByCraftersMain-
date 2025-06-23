import React from 'react'
import Image from 'next/image'
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from './ui/accordion'

const FAQ = () => {
  return (
    <section className="bg-[#f7f9fb] py-16 md:py-24 relative overflow-hidden w-full">
      {/* Background Image */}
      <div className="absolute max-md:hidden right-1/3 top-1/2 transform -translate-y-1/2 z-0 w-full flex justify-center pointer-events-none select-none">
        <Image
          src="/faq.png"
          alt="FAQ background"
          width={420}
          height={420}
          className="opacity-20 max-w-7xl w-full h-auto"
        />
      </div>
      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
        <div className="flex flex-col md:flex-row gap-10 items-center md:items-start">
          {/* Left: Heading */}
          <div className="w-full md:w-1/3 justify-center flex flex-col items-center md:items-start">
            <h2 className="text-3xl md:text-5xl font-extrabold text-gray-900 leading-tight mb-0 text-left whitespace-pre-line">
              Frequently{`\n`}Asked{`\n`}Questions
            </h2>
          </div>
          {/* Right: FAQ Cards */}
          <div className="w-full md:w-2/3 flex flex-col gap-4">
           
            <Accordion type="single" collapsible className="flex flex-col gap-4">
            <AccordionItem value="item-0">
                <AccordionTrigger className="bg-white p-6 rounded-xl shadow-md border border-[#e3e8ee] text-left text-base md:text-lg font-semibold text-gray-900 hover:no-underline">
                How can I contact bycrafters Team?
                </AccordionTrigger>
                <AccordionContent className="bg-white px-6 pb-6 rounded-b-xl border border-t-0 border-[#e3e8ee] text-gray-600 text-sm md:text-base">
                <p className="text-gray-600 text-sm md:text-base mb-1">
                You can reach us through our contact form on our website or by emailing us at <span className="font-semibold text-gray-900">info@bycrafters.com</span>
              </p>
              <p className="text-gray-600 text-sm md:text-base">We typically respond within 24 hours.</p>
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-1">
                <AccordionTrigger className="bg-white p-6 rounded-xl shadow-md border border-[#e3e8ee] text-left text-base md:text-lg font-semibold text-gray-900 hover:no-underline">
                  What services do you offer?
                </AccordionTrigger>
                <AccordionContent className="bg-white px-6 pb-6 rounded-b-xl border border-t-0 border-[#e3e8ee] text-gray-600 text-sm md:text-base">
                  We offer website design and development, app development, AI integration, digital marketing, custom digital solutions, and end-to-end support.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-2">
                <AccordionTrigger className="bg-white p-6 rounded-xl shadow-md border border-[#e3e8ee] text-left text-base md:text-lg font-semibold text-gray-900 hover:no-underline mt-0">
                  Do you provide website maintenance services?
                </AccordionTrigger>
                <AccordionContent className="bg-white px-6 pb-6 rounded-b-xl border border-t-0 border-[#e3e8ee] text-gray-600 text-sm md:text-base">
                  Yes, we offer website maintenance services to ensure your site remains secure, up-to-date, and performing optimally.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-3">
                <AccordionTrigger className="bg-white p-6 rounded-xl shadow-md border border-[#e3e8ee] text-left text-base md:text-lg font-semibold text-gray-900 hover:no-underline mt-0">
                  How long does it take to design and develop a website?
                </AccordionTrigger>
                <AccordionContent className="bg-white px-6 pb-6 rounded-b-xl border border-t-0 border-[#e3e8ee] text-gray-600 text-sm md:text-base">
                  The timeline varies depending on the complexity of the project, but typically ranges from 4-12 weeks for a complete website.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-4">
                <AccordionTrigger className="bg-white p-6 rounded-xl shadow-md border border-[#e3e8ee] text-left text-base md:text-lg font-semibold text-gray-900 hover:no-underline mt-0">
                  Do you require a deposit for projects?
                </AccordionTrigger>
                <AccordionContent className="bg-white px-6 pb-6 rounded-b-xl border border-t-0 border-[#e3e8ee] text-gray-600 text-sm md:text-base">
                  Yes, we typically require a 50% deposit to begin work, with the remaining balance due upon project completion.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </div>
      </div>
    </section>
  )
}

export default FAQ
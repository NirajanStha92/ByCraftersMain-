import React from 'react'
import Image from 'next/image'

const AiIntegration = () => {
  return (
    <>
      <div className="w-[90vw] xl:w-[85vw]  p-8 lg:p-12 mb-20">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
            <div className="flex-1 lg:pr-8">
              <h3 className="text-3xl lg:text-4xl font-bold mb-4">AI Integration</h3>
              <p className="text-xl text-blue-600 font-semibold mb-4">Smart Solutions That Evolve With You</p>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Leverage the power of AI to automate tasks, understand user behavior, and enhance decision-making. We help you future-proof your business with tailored AI implementations.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex items-center space-x-2 text-gray-700">
                  <span className="w-2 h-2 bg-blue-600 rounded-full"></span>
                  <span className="text-lg">Chatbots & Virtual Assistants</span>
                </div>
                <div className="flex items-center space-x-2 text-gray-700">
                  <span className="w-2 h-2 bg-blue-600 rounded-full"></span>
                  <span className="text-lg">Recommendation Systems</span>
                </div>
                <div className="flex items-center space-x-2 text-gray-700">
                  <span className="w-2 h-2 bg-blue-600 rounded-full"></span>
                  <span className="text-lg">Predictive Analytics</span>
                </div>
                <div className="flex items-center space-x-2 text-gray-700">
                  <span className="w-2 h-2 bg-blue-600 rounded-full"></span>
                  <span className="text-lg">Natural Language Processing</span>
                </div>
              </div>
            </div>
            <div className="w-full lg:w-[45%]">
              <div className="relative w-full h-[300px] lg:h-[400px] rounded-2xl overflow-hidden shadow-2xl">
                <Image 
                  src="/Mask group-4.png" 
                  alt="AI Integration" 
                  fill
                  sizes="(max-width: 768px) 100vw, 45vw"
                  priority
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
              </div>
            </div>
          </div>
        </div>
    </>
  )
}

export default AiIntegration

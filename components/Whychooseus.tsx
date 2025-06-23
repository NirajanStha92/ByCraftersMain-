import React from "react";
import { PhonebacksvgImage } from "./svg-background";

const Whychooseus = () => {
  return (
    <section className="bg-white py-20 w-full">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          {/* Left: Heading and features */}
          <div>
            <h2 className="text-3xl md:text-5xl font-semibold mb-12">
              Why <span className="text-[#1D7BF6]">Choose Us.</span>
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-10">
              <div>
                <h3 className="text-base md:text-lg font-bold text-gray-900 mb-2">
                  Partner-Centric Approach
                </h3>
                <p className="text-sm md:text-base font-medium text-gray-500 leading-relaxed">
                  We work collaboratively with our partners to achieve shared success treating your
                  goals as our own
                </p>
              </div>
              <div>
                <h3 className="text-base md:text-lg font-bold text-gray-900 mb-2">
                  End-to-End Approach
                </h3>
                <p className="text-sm md:text-base font-medium text-gray-500 leading-relaxed">
                  We work collaboratively with our partners to achieve shared success treating your
                  goals as our own
                </p>
              </div>
              <div>
                <h3 className="text-base md:text-lg font-bold text-gray-900 mb-2">
                  Affordability with Quality
                </h3>
                <p className="text-sm md:text-base font-medium text-gray-500 leading-relaxed">
                  Premium services tailored for small businesses, ensuring value for every
                  dollar spent
                </p>
              </div>
              <div>
                <h3 className="text-base md:text-lg font-bold text-gray-900 mb-2">
                  Global Expertise, Local Focus
                </h3>
                <p className="text-sm md:text-base font-medium text-gray-500 leading-relaxed">
                  While our expertise spans the globe, our commitment is firmly rooted in serving
                  small businesses in the US
                </p>
              </div>
            </div>
          </div>

          {/* Right: Phone mockups */}
          <div className="relative flex justify-center md:justify-end">
            <div className="relative w-[300px] h-[500px]">
            {/* Foreground Phone */}
              <div className="absolute right-14 top-8">
                <PhonebacksvgImage className="w-[240px] h-[480px]" />
              </div>
              {/* Background Phone */}
              <div className="absolute right-0 top-0" style={{ filter: 'blur(0.5px)' }}>
                <PhonebacksvgImage className="w-[240px] h-[480px] opacity-80" />
              </div>
              
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Whychooseus;

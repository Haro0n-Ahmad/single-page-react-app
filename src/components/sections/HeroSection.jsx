import React from 'react';

export default function HeroSection() {
  return (
    <section className="bg-[#5a6d5e] text-white py-32 md:py-40 relative overflow-hidden min-h-screen flex items-center">
      <div className="absolute inset-0 overflow-hidden">
        {/* Top Left Image */}
        <div className="absolute top-24 left-6 md:top-32 md:left-16 w-40 md:w-56 h-32 md:h-44 rounded-2xl shadow-2xl overflow-hidden transform -rotate-6">
          <img 
            src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=400&h=400&fit=crop" 
            alt="Students studying together" 
            className="w-full h-full object-cover"
          />
        </div>

        {/* Top Right Image */}
        <div className="absolute top-20 right-6 md:top-28 md:right-16 w-40 md:w-56 h-40 md:h-52 rounded-2xl shadow-2xl overflow-hidden transform rotate-6">
          <img 
            src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=400&h=400&fit=crop" 
            alt="Student in library" 
            className="w-full h-full object-cover"
          />
        </div>

        {/* Bottom Left Image */}
        <div className="absolute bottom-8 left-6 md:bottom-16 md:left-16 w-36 md:w-48 h-36 md:h-48 rounded-2xl shadow-2xl overflow-hidden transform -rotate-3">
          <img 
            src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=400&h=400&fit=crop" 
            alt="Group collaboration" 
            className="w-full h-full object-cover"
          />
        </div>

        {/* Bottom Right Image */}
        <div className="absolute bottom-8 right-6 md:bottom-16 md:right-16 w-40 md:w-60 h-40 md:h-56 rounded-2xl shadow-2xl overflow-hidden transform rotate-3">
          <img 
            src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=400&h=400&fit=crop" 
            alt="Students working together" 
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-12 relative z-10">
        <div className="text-center">
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-light text-white leading-[1.1] mb-8 tracking-tight">
            Academic<br />
            Excellence in<br />
            Montreal
          </h1>
          
          <p className="text-base md:text-lg text-white/90 max-w-2xl mx-auto mb-10 leading-relaxed font-light">
            Expert tutoring aligned with Quebec's official curriculum.<br />
            Where every lesson is a step towards mastery.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button className="px-8 md:px-10 py-3 md:py-3.5 bg-white/90 text-[#5a6d5e] font-medium rounded-full text-base md:text-lg hover:bg-white transition-colors duration-200 shadow-lg">
              Book Your First Session
            </button>
            <button className="px-8 md:px-10 py-3 md:py-3.5 text-white font-medium rounded-full text-base md:text-lg hover:bg-white/10 transition-colors duration-200 flex items-center gap-2">
              View Plans
              <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
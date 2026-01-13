import React from 'react';

export default function CTASection() {
  return (
    <section className="relative h-[800px] w-full overflow-hidden mt-0">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img 
          src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=2071&auto=format&fit=crop" 
          alt="Students studying together"
          className="w-full h-full object-cover"
        />
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/40"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center px-4 text-center">
        <h2 className="text-4xl sm:text-5xl lg:text-6xl font-serif text-white mb-6 max-w-4xl">
          Ready to <span className="italic font-light">Excel</span>?
        </h2>
        
        <p className="text-white/90 text-base sm:text-lg mb-8 max-w-2xl">
          Join the community of Montreal parents who have chosen confidence and success for their children.
        </p>

        <a href="/get-started">
          <button className="bg-white text-gray-900 px-8 py-3.5 rounded-full text-base font-medium hover:bg-gray-100 transition-colors shadow-lg">
            Get Started Today
          </button>
        </a>
      </div>
    </section>
  );
}
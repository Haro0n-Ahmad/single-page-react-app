import React from "react";

export default function PhilosophySection() {
  return (
    <section
      id="philosophy"
      className="bg-brand-beige/20 relative min-h-[200vh]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* LEFT — Sticky Text */}
          <div className="relative">
            <div className="sticky top-24 flex flex-col justify-center min-h-screen">
              <span className="text-sm font-semibold text-brand-green/60 tracking-widest uppercase mb-4">
                Our Philosophy
              </span>

              <h2 className="font-serif text-5xl md:text-6xl font-bold text-brand-green leading-tight mb-8">
                Cultivating Wisdom & Confidence
              </h2>

              <p className="text-lg text-brand-green/80 leading-relaxed mb-10">
                We believe that true education goes beyond memorization. It is
                about understanding the &apos;why&apos; behind the
                &apos;what&apos;. Our approach is rooted in the official Quebec
                curriculum but delivered with a personalized touch that schools
                often cannot provide.
              </p>

              <button className="inline-flex items-center justify-center px-8 py-3 border-2 border-brand-green text-brand-green font-semibold rounded-full hover:bg-brand-green hover:text-brand-beige transition-all duration-200 w-fit">
                Meet our Tutors
              </button>
            </div>
          </div>

          {/* RIGHT — Scroll Slider */}
          <div className="flex flex-col gap-24 py-24">
            {/* Image 1 */}
            <div>
              <div className="relative h-[500px] rounded-3xl overflow-hidden shadow-2xl bg-white">
                <img
                  src="https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=1200&h=900&fit=crop"
                  alt="Learning environment"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="mt-12 mb-12">
                <span className="text-sm font-semibold text-brand-green/60 tracking-widest uppercase mb-3 block">
                  01
                </span>
                <h3 className="text-3xl font-bold text-brand-green mb-4">
                  Official Curriculum Alignment
                </h3>
                <p className="text-base text-brand-green/80 leading-relaxed">
                  Every session is meticulously planned to follow the Quebec government-approved curriculum. We ensure that what your child learns with us directly translates to better performance in their school classroom.
                </p>
              </div>
            </div>

            {/* Image 2 (same for now, replace later) */}
            <div>
              <div className="relative h-[500px] rounded-3xl overflow-hidden shadow-2xl bg-white">
                <img
                  src="https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=1200&h=900&fit=crop"
                  alt="Classroom discussion"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="mt-12 mb-12">
                <span className="text-sm font-semibold text-brand-green/60 tracking-widest uppercase mb-3 block">
                  02
                </span>
                <h3 className="text-3xl font-bold text-brand-green mb-4">
                  Official Curriculum Alignment
                </h3>
                <p className="text-base text-brand-green/80 leading-relaxed">
                  Every session is meticulously planned to follow the Quebec government-approved curriculum. We ensure that what your child learns with us directly translates to better performance in their school classroom.
                </p>
              </div>
            </div>

            {/* Image 3 */}
            <div>
              <div className="relative h-[500px] rounded-3xl overflow-hidden shadow-2xl bg-white">
                <img
                  src="https://images.unsplash.com/photo-1523580846011-d3a5bc25702b?w=1200&h=900&fit=crop"
                  alt="Students studying together"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="mt-12 mb-12">
                <span className="text-sm font-semibold text-brand-green/60 tracking-widest uppercase mb-3 block">
                  03
                </span>
                <h3 className="text-3xl font-bold text-brand-green mb-4">
                  Official Curriculum Alignment
                </h3>
                <p className="text-base text-brand-green/80 leading-relaxed">
                  Every session is meticulously planned to follow the Quebec government-approved curriculum. We ensure that what your child learns with us directly translates to better performance in their school classroom.
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

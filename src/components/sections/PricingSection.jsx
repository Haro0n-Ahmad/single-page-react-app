import React from 'react';
import { Check, Award, Calendar } from 'lucide-react';

export default function PricingSection() {
  return (
    <section className="bg-[#4a5d4e] py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-12">
          <h2 className="text-4xl sm:text-5xl font-serif text-white mb-4">
            Invest in their<br />
            <span className="italic">Future</span>
          </h2>
          <p className="text-white/80 text-sm max-w-md">
            Choose the plan that works best for you. Start with a single session or commit to unlimited access.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {/* Drop-in Course Card */}
          <div className="bg-[#e8e4db] rounded-2xl p-8 shadow-lg">
            <div className="mb-6">
              <h3 className="text-2xl font-serif text-gray-800 mb-2">Drop-in Course</h3>
              <p className="text-sm text-gray-600">Perfect for trying us out</p>
            </div>

            <div className="mb-8">
              <div className="flex items-baseline mb-1">
                <span className="text-5xl font-serif text-gray-800">$35</span>
                <span className="text-gray-600 ml-2">/session</span>
              </div>
            </div>

            <ul className="space-y-3 mb-8">
              <li className="flex items-start text-sm text-gray-700">
                <Check className="w-4 h-4 text-gray-600 mr-3 mt-0.5 flex-shrink-0" />
                <span>Single session access</span>
              </li>
              <li className="flex items-start text-sm text-gray-700">
                <Check className="w-4 h-4 text-gray-600 mr-3 mt-0.5 flex-shrink-0" />
                <span>Choose your preferred instructor</span>
              </li>
              <li className="flex items-start text-sm text-gray-700">
                <Check className="w-4 h-4 text-gray-600 mr-3 mt-0.5 flex-shrink-0" />
                <span>Small group learning (max 5 students)</span>
              </li>
              <li className="flex items-start text-sm text-gray-700">
                <Check className="w-4 h-4 text-gray-600 mr-3 mt-0.5 flex-shrink-0" />
                <span>Curriculum-aligned content</span>
              </li>
              <li className="flex items-start text-sm text-gray-700">
                <Check className="w-4 h-4 text-gray-600 mr-3 mt-0.5 flex-shrink-0" />
                <span>No commitment required</span>
              </li>
              <li className="flex items-start text-sm text-gray-700">
                <Check className="w-4 h-4 text-gray-600 mr-3 mt-0.5 flex-shrink-0" />
                <span>Homework help</span>
              </li>
              <li className="flex items-start text-sm text-gray-700">
                <Check className="w-4 h-4 text-gray-600 mr-3 mt-0.5 flex-shrink-0" />
                <span>Exam prep</span>
              </li>
            </ul>

            <button className="w-full bg-[#4a5d4e] text-white py-3 rounded-lg font-medium hover:bg-[#3d4d41] transition-colors">
              Book a Session
            </button>
          </div>

          {/* Monthly Access Card */}
          <div className="bg-[#e8e4db] rounded-2xl p-8 shadow-lg relative">
            <div className="absolute top-4 right-4 bg-[#4a5d4e] text-white text-xs px-3 py-1 rounded-full">
              MOST POPULAR
            </div>

            <div className="mb-6">
              <h3 className="text-2xl font-serif text-gray-800 mb-2">Monthly Access</h3>
              <p className="text-sm text-gray-600">Full access to all tutoring services</p>
            </div>

            <div className="mb-8">
              <div className="flex items-baseline mb-1">
                <span className="text-5xl font-serif text-gray-800">$199</span>
                <span className="text-gray-600 ml-2">/month</span>
              </div>
            </div>

            <ul className="space-y-3 mb-8">
              <li className="flex items-start text-sm text-gray-700">
                <Check className="w-4 h-4 text-gray-600 mr-3 mt-0.5 flex-shrink-0" />
                <span>Unlimited session bookings</span>
              </li>
              <li className="flex items-start text-sm text-gray-700">
                <Check className="w-4 h-4 text-gray-600 mr-3 mt-0.5 flex-shrink-0" />
                <span>Choose your preferred instructor</span>
              </li>
              <li className="flex items-start text-sm text-gray-700">
                <Check className="w-4 h-4 text-gray-600 mr-3 mt-0.5 flex-shrink-0" />
                <span>Small group learning (max 5 students)</span>
              </li>
              <li className="flex items-start text-sm text-gray-700">
                <Check className="w-4 h-4 text-gray-600 mr-3 mt-0.5 flex-shrink-0" />
                <span>Curriculum-aligned content</span>
              </li>
              <li className="flex items-start text-sm text-gray-700">
                <Check className="w-4 h-4 text-gray-600 mr-3 mt-0.5 flex-shrink-0" />
                <span>Progress tracking and notes</span>
              </li>
              <li className="flex items-start text-sm text-gray-700">
                <Check className="w-4 h-4 text-gray-600 mr-3 mt-0.5 flex-shrink-0" />
                <span>Direct parent-tutor messaging</span>
              </li>
              <li className="flex items-start text-sm text-gray-700">
                <Check className="w-4 h-4 text-gray-600 mr-3 mt-0.5 flex-shrink-0" />
                <span>Homework help</span>
              </li>
              <li className="flex items-start text-sm text-gray-700">
                <Check className="w-4 h-4 text-gray-600 mr-3 mt-0.5 flex-shrink-0" />
                <span>Exam prep</span>
              </li>
              <li className="flex items-start text-sm text-gray-700">
                <Check className="w-4 h-4 text-gray-600 mr-3 mt-0.5 flex-shrink-0" />
                <span>Academic enrichment program</span>
              </li>
              <li className="flex items-start text-sm text-gray-700">
                <Check className="w-4 h-4 text-gray-600 mr-3 mt-0.5 flex-shrink-0" />
                <span>Academic summer camps</span>
              </li>
            </ul>

            <button className="w-full bg-[#4a5d4e] text-white py-3 rounded-lg font-medium hover:bg-[#3d4d41] transition-colors">
              Subscribe Now
            </button>
          </div>
        </div>

        {/* Bottom Features */}
        <div className="grid md:grid-cols-2 gap-8">
          <div className="flex items-start space-x-4">
            <div className="bg-white/10 p-3 rounded-lg">
              <Award className="w-6 h-6 text-white" />
            </div>
            <div>
              <h4 className="text-white font-semibold mb-1">Premium Quality</h4>
              <p className="text-white/70 text-sm">Top-tier expertise only</p>
            </div>
          </div>

          <div className="flex items-start space-x-4">
            <div className="bg-white/10 p-3 rounded-lg">
              <Calendar className="w-6 h-6 text-white" />
            </div>
            <div>
              <h4 className="text-white font-semibold mb-1">Flexible Terms</h4>
              <p className="text-white/70 text-sm">Cancel anytime policy, no monthly plans</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
import React from "react";

const Footer = () => {
  return (
    <footer className="bg-[#3F4F3E] text-[#D8E0D2]">
      <div className="max-w-7xl mx-auto px-6 pt-16 pb-10">
        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-10">
          {/* Brand Column */}
          <div className="md:col-span-1">
            <h2 className="text-2xl font-serif text-[#F5E6CF] mb-4">
              Educa Tutoring
            </h2>
            <p className="text-sm leading-relaxed text-[#C7D0C2] mb-6">
              Empowering Montreal’s youth through structured,
              curriculum-aligned tutoring. We build the
              foundation for lifelong learning and academic
              achievement.
            </p>

            <h3 className="text-sm font-semibold text-[#F5E6CF] mb-2">
              Address
            </h3>
            <p className="text-sm text-[#C7D0C2] leading-relaxed">
              9520 Blvd. Acadie, Suite 225
              <br />
              Montreal, Quebec
              <br />
              Canada
            </p>
          </div>

          {/* Platform */}
          <div>
            <h3 className="text-sm font-semibold text-[#F5E6CF] mb-4">
              Platform
            </h3>
            <ul className="space-y-2 text-sm text-[#C7D0C2]">
              <li>Philosophy</li>
              <li>Curriculum</li>
              <li>Pricing</li>
              <li>Our Instructors</li>
            </ul>
          </div>

          {/* Account */}
          <div>
            <h3 className="text-sm font-semibold text-[#F5E6CF] mb-4">
              Account
            </h3>
            <ul className="space-y-2 text-sm text-[#C7D0C2]">
              <li>Parent Login</li>
              <li>Enroll Now</li>
              <li>Book a Session</li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-sm font-semibold text-[#F5E6CF] mb-4">
              Company
            </h3>
            <ul className="space-y-2 text-sm text-[#C7D0C2]">
              <li>Contact Us</li>
              <li>FAQ</li>
              <li>Franchise Opportunity</li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="text-sm font-semibold text-[#F5E6CF] mb-4">
              Legal
            </h3>
            <ul className="space-y-2 text-sm text-[#C7D0C2]">
              <li>Privacy Policy</li>
              <li>Cancellation Policy</li>
              <li>Media Consent Form</li>
              <li>Liability Waiver</li>
              <li>Terms of Service</li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-[#556554] mt-14 pt-6">
          <p className="text-xs text-[#B8C2B3]">
            © 2026 Educa Tutoring. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

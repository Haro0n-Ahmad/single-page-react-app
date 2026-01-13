import React, { useState } from 'react';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isTutorDropdownOpen, setIsTutorDropdownOpen] = useState(false);
  const [language, setLanguage] = useState('EN');

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#4a5d4e] text-brand-text border-b border-brand-beige/10 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 h-20 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center">
          <a href="/" className="text-xl sm:text-2xl font-serif font-bold tracking-tight text-white">
            Educa Tutoring
          </a>
        </div>
        
        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center space-x-6">
          <nav className="flex items-center space-x-10 text-sm font-medium text-brand-beige">
            <a href="#philosophy" className="hover:opacity-80 transition-opacity text-brand-beige-light">
              Philosophy
            </a>
            <a href="#curriculum" className="hover:opacity-80 transition-opacity text-brand-beige-light">
              Curriculum
            </a>
            <a href="#pricing" className="hover:opacity-80 transition-opacity text-brand-beige-light">
              Pricing
            </a>
            
            {/* I'm a Tutor Dropdown */}
            <div className="relative group">
              <button 
                onClick={() => setIsTutorDropdownOpen(!isTutorDropdownOpen)}
                className="flex items-center space-x-1 hover:opacity-80 transition-opacity outline-none cursor-pointer"
              >
                <span className="text-brand-beige-light">I'm a Tutor</span>
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 opacity-70 text-brand-beige-light">
                  <path d="m6 9 6 6 6-6"></path>
                </svg>
              </button>
              
              {/* Dropdown Menu */}
              <div className="hidden group-hover:block absolute left-0 mt-0 w-48 bg-[#4a5d4e]/95 rounded-lg shadow-xl py-2 z-50 border border-brand-beige/10">
                <a href="/tutor-signin" className="block px-4 py-2 text-brand-beige-light hover:bg-white/10 transition-colors">
                  Sign In
                </a>
                <a href="/tutor-register" className="block px-4 py-2 text-brand-beige-light hover:bg-white/10 transition-colors">
                  Register
                </a>
                <a href="/tutor-dashboard" className="block px-4 py-2 text-brand-beige-light hover:bg-white/10 transition-colors">
                  Dashboard
                </a>
              </div>
            </div>
          </nav>

          {/* Action Buttons */}
          <a href="/parent-login">
            <button className="text-brand-beige border border-brand-beige px-7 py-2.5 rounded-full text-sm font-medium hover:bg-white/10 transition-colors">
              Parent Login
            </button>
          </a>
          <a href="/enroll">
            <button className="text-brand-beige border border-brand-beige px-7 py-2.5 rounded-full text-sm font-medium hover:bg-white/10 transition-colors">
              Enroll Now
            </button>
          </a>

          {/* Language Selector */}
          <div className="flex items-center bg-white/15 rounded-full px-1.5 py-1.5 text-xs font-bold space-x-0">
            <button 
              onClick={() => setLanguage('EN')}
              className={`px-4 py-1.5 rounded-full cursor-pointer transition-all ${
                language === 'EN' 
                  ? 'bg-brand-beige text-brand-green shadow-sm' 
                  : 'text-brand-beige-light opacity-70 hover:opacity-100'
              }`}
            >
              EN
            </button>
            <button 
              onClick={() => setLanguage('FR')}
              className={`px-4 py-1.5 rounded-full cursor-pointer transition-all ${
                language === 'FR' 
                  ? 'bg-brand-beige text-brand-green shadow-sm' 
                  : 'text-brand-beige-light opacity-70 hover:opacity-100'
              }`}
            >
              FR
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <div className="flex lg:hidden items-center space-x-3">
          {/* Mobile Language Selector */}
          <div className="flex items-center bg-white/10 rounded-full px-1.5 py-1.5 text-xs font-bold">
            <button 
              onClick={() => setLanguage('EN')}
              className={`px-3 sm:px-4 py-1.5 rounded-full cursor-pointer transition-all ${
                language === 'EN' 
                  ? 'bg-brand-beige text-brand-green' 
                  : 'text-brand-beige-light opacity-60'
              }`}
            >
              EN
            </button>
            <button 
              onClick={() => setLanguage('FR')}
              className={`px-3 sm:px-4 py-1.5 rounded-full cursor-pointer transition-all ${
                language === 'FR' 
                  ? 'bg-brand-beige text-brand-green' 
                  : 'text-brand-beige-light opacity-60 hover:opacity-100'
              }`}
            >
              FR
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            className="inline-flex items-center justify-center h-10 w-10 text-brand-beige hover:bg-white/10 hover:text-brand-beige-light border-0 rounded-md transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6">
              <line x1="4" x2="20" y1="12" y2="12"></line>
              <line x1="4" x2="20" y1="6" y2="6"></line>
              <line x1="4" x2="20" y1="18" y2="18"></line>
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="lg:hidden bg-brand-green/95 border-t border-brand-beige/10 py-4 px-4">
          <nav className="flex flex-col gap-4">
            <a href="#philosophy" className="text-brand-beige-light font-medium hover:opacity-80 transition-opacity">
              Philosophy
            </a>
            <a href="#curriculum" className="text-brand-beige-light font-medium hover:opacity-80 transition-opacity">
              Curriculum
            </a>
            <a href="#pricing" className="text-brand-beige-light font-medium hover:opacity-80 transition-opacity">
              Pricing
            </a>
            <a href="/tutor-signin" className="text-brand-beige-light font-medium hover:opacity-80 transition-opacity">
              I'm a Tutor
            </a>

            <div className="border-t border-brand-beige/10 pt-4 flex flex-col gap-3">
              <a href="/parent-login">
                <button className="w-full text-brand-beige border border-brand-beige px-7 py-2.5 rounded-full text-sm font-medium hover:bg-white/10 transition-colors">
                  Parent Login
                </button>
              </a>
              <a href="/enroll">
                <button className="w-full text-brand-beige border border-brand-beige px-7 py-2.5 rounded-full text-sm font-medium hover:bg-white/10 transition-colors">
                  Enroll Now
                </button>
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}

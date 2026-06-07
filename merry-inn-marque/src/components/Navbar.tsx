import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, MessageSquare, Tent } from 'lucide-react';
import { BUSINESS_INFO } from '../data';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Services', href: '#services' },
    { name: 'Estimate Quote', href: '#quote-builder' },
    { name: 'Book Now', href: '#booking-section' },
    { name: 'Why Us', href: '#why-us' },
    { name: 'About Us', href: '#about' },
    { name: 'Testimonials', href: '#testimonials' },
    { name: 'Contact', href: '#contact' },
  ];

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      const offset = 80; // height of fixed header
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
      setIsOpen(false);
    }
  };

  return (
    <nav
      id="navbar"
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-slate-900/95 shadow-lg backdrop-blur-md py-3 text-white border-b border-slate-800'
          : 'bg-gradient-to-b from-slate-950/80 to-transparent py-5 text-white'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a
            id="nav-logo"
            href="#home"
            onClick={(e) => handleLinkClick(e, '#home')}
            className="flex items-center space-x-2 group focus:outline-none"
          >
            <div className="bg-amber-500 text-slate-950 p-2 rounded-lg transition-transform duration-300 group-hover:scale-110">
              <Tent className="h-6 w-6" />
            </div>
            <span className="font-serif font-bold text-lg sm:text-2xl tracking-wide bg-gradient-to-r from-amber-100 via-amber-200 to-amber-400 bg-clip-text text-transparent">
              {BUSINESS_INFO.name}
            </span>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-7">
            <div className="flex space-x-1">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  id={`nav-link-${link.name.toLowerCase().replace(' ', '-')}`}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className="px-3 py-2 text-sm font-medium text-slate-200 hover:text-amber-400 rounded-md transition-colors duration-200 relative group"
                >
                  {link.name}
                  <span className="absolute bottom-0 left-3 right-3 h-0.5 bg-amber-400 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-center" />
                </a>
              ))}
            </div>

            {/* Premium CTA Button */}
            <div className="flex items-center space-x-3 border-l border-slate-700 pl-6">
              <a
                id="header-cta-phone"
                href={`tel:${BUSINESS_INFO.phone}`}
                className="flex items-center text-xs font-semibold text-slate-300 hover:text-amber-400 transition-colors"
              >
                <Phone className="h-4 w-4 mr-1 text-amber-500" />
                {BUSINESS_INFO.phone}
              </a>
              <a
                id="header-cta-chat"
                href={`https://wa.me/92${BUSINESS_INFO.whatsapp.substring(1)}`}
                target="_blank"
                rel="noreferrer"
                className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-semibold px-4 py-2 rounded-full text-sm inline-flex items-center space-x-1 transition-all group shadow-md"
              >
                <MessageSquare className="h-4 w-4 mr-0.5 group-hover:scale-110 transition-transform" />
                <span>Quick Quote</span>
              </a>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden flex items-center space-x-2">
            <a
              id="mobile-nav-whatsapp"
              href={`https://wa.me/92${BUSINESS_INFO.whatsapp.substring(1)}`}
              target="_blank"
              rel="noreferrer"
              className="bg-amber-500/10 text-amber-400 hover:bg-amber-500/20 p-2 rounded-lg transition-all"
              aria-label="WhatsApp Us"
            >
              <MessageSquare className="h-5 w-5" />
            </a>
            <button
              id="mobile-nav-toggle"
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 focus:outline-none transition-all"
              aria-expanded={isOpen}
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        id="mobile-menu"
        className={`lg:hidden transition-all duration-300 ease-in-out overflow-hidden ${
          isOpen ? 'max-h-screen opacity-100 bg-slate-900 border-b border-slate-800' : 'max-h-0 opacity-0 pointer-events-none'
        }`}
      >
        <div className="px-4 pt-2 pb-6 space-y-1 sm:px-6">
          {navLinks.map((link) => (
            <a
              key={link.name}
              id={`mobile-nav-link-${link.name.toLowerCase().replace(' ', '-')}`}
              href={link.href}
              onClick={(e) => handleLinkClick(e, link.href)}
              className="block px-3 py-3 rounded-md text-base font-medium text-slate-200 hover:bg-slate-800 hover:text-amber-400 transition-colors"
            >
              {link.name}
            </a>
          ))}
          <div className="pt-4 border-t border-slate-800 space-y-3">
            <a
              id="mobile-menu-cta-phone"
              href={`tel:${BUSINESS_INFO.phone}`}
              className="flex items-center justify-center px-4 py-3 rounded-md text-base font-medium text-slate-300 border border-slate-700 bg-slate-800/50 hover:bg-slate-800 transition-all"
            >
              <Phone className="h-5 w-5 mr-2 text-amber-500" />
              Call Support: {BUSINESS_INFO.phone}
            </a>
            <a
              id="mobile-menu-cta-whatsapp"
              href={`https://wa.me/92${BUSINESS_INFO.whatsapp.substring(1)}`}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-center px-4 py-3 rounded-md text-base font-medium bg-amber-500 text-slate-950 font-semibold hover:bg-amber-400 transition-all shadow-md"
            >
              <MessageSquare className="h-5 w-5 mr-2" />
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}

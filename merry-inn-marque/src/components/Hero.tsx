import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, ArrowRight, Phone, MessageSquare } from 'lucide-react';
import { BUSINESS_INFO, HERO_IMAGE } from '../data';

export default function Hero() {
  const handleScrollToQuote = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    const element = document.querySelector('#quote-builder');
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-slate-950 text-white pt-20">
      {/* Background Image with Dark Vignette Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={HERO_IMAGE}
          alt="Premium Marquee Decoration"
          className="w-full h-full object-cover object-center scale-105 filter brightness-50 contrast-110 select-none animate-[pulse_10s_infinite_alternate]"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-radial-gradient from-slate-900/10 via-slate-950/80 to-slate-950 z-10" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent z-10" />
      </div>

      {/* Hero Content */}
      <div className="relative z-20 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-12 pb-20">
        {/* Upper Micro-Badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="inline-flex items-center space-x-2 bg-amber-500/15 border border-amber-500/30 text-amber-300 px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-widest mb-6 backdrop-blur-sm"
        >
          <Sparkles className="h-3.5 w-3.5 text-amber-500 animate-pulse" />
          <span>Award-Winning Event Management</span>
        </motion.div>

        {/* Hero Title */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-serif text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight mb-6 text-slate-100"
        >
          Welcome to <br />
          <span className="bg-gradient-to-r from-amber-100 via-amber-200 to-amber-400 bg-clip-text text-transparent italic font-extrabold pr-1">
            {BUSINESS_INFO.name}
          </span>
        </motion.h1>

        {/* Hero Tagline */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="text-lg sm:text-2xl font-light text-slate-300 max-w-3xl mx-auto font-sans leading-relaxed mb-4 text-center"
        >
          {BUSINESS_INFO.tagline}
        </motion.p>

        {/* Subtitle description */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="text-sm sm:text-base text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed font-sans"
        >
          {BUSINESS_INFO.shortIntro}
        </motion.p>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 px-4 sm:px-0"
        >
          <button
            id="hero-cta-quote"
            onClick={handleScrollToQuote}
            className="w-full sm:w-auto bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold px-8 py-4 rounded-full text-base inline-flex items-center justify-center space-x-2 transition-all duration-300 hover:scale-105 active:scale-95 shadow-xl shadow-amber-500/10 hover:shadow-amber-500/25 group cursor-pointer"
          >
            <span>Get Live Quotation</span>
            <ArrowRight className="h-5 w-5 group-hover:translate-x-1.5 transition-transform" />
          </button>
          
          <a
            id="hero-cta-whatsapp"
            href={`https://wa.me/92${BUSINESS_INFO.whatsapp.substring(1)}`}
            target="_blank"
            rel="noreferrer"
            className="w-full sm:w-auto bg-slate-800/80 hover:bg-slate-700/80 border border-slate-700 hover:border-slate-600 text-amber-400 font-semibold px-8 py-4 rounded-full text-base inline-flex items-center justify-center space-x-2 transition-all duration-300 backdrop-blur-sm cursor-pointer"
          >
            <MessageSquare className="h-5 w-5 text-amber-500" />
            <span>Chat on WhatsApp</span>
          </a>

          <a
            id="hero-cta-call"
            href={`tel:${BUSINESS_INFO.phone}`}
            className="w-full sm:w-auto bg-slate-950/40 hover:bg-slate-900/40 border border-slate-800 hover:border-slate-700 text-slate-300 font-medium px-6 py-4 rounded-full text-base inline-flex items-center justify-center space-x-2 transition-all duration-300 backdrop-blur-sm cursor-pointer"
          >
            <Phone className="h-4 w-4 text-slate-400" />
            <span>Call 24/7 Hotline</span>
          </a>
        </motion.div>
      </div>

      {/* Scroll Down Hint */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 hidden md:flex flex-col items-center">
        <span className="text-xs tracking-widest text-slate-500 uppercase mb-2">Scroll To Explore</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          className="w-1 px-1 py-3 border border-slate-600 rounded-full h-8 flex items-start justify-center"
        >
          <div className="w-1 h-1.5 bg-amber-400 rounded-full" />
        </motion.div>
      </div>
    </section>
  );
}

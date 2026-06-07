import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';
import { TESTIMONIALS } from '../data';

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? TESTIMONIALS.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev === TESTIMONIALS.length - 1 ? 0 : prev + 1));
  };

  return (
    <section id="testimonials" className="py-24 bg-slate-50 text-slate-900 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-amber-600 font-semibold tracking-wider text-xs uppercase block mb-3 font-sans">
            Success Stories
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold tracking-tight text-slate-900 mb-4">
            Hear from Our Clients
          </h2>
          <div className="h-1 w-20 bg-amber-500 mx-auto rounded-full mb-6" />
          <p className="text-slate-600 font-sans text-base sm:text-lg leading-relaxed">
            Our commitment to delivering gorgeous and reliable wedding and corporate spaces shows in the smiles of our customers.
          </p>
        </div>

        {/* Carousel slide container */}
        <div className="max-w-4xl mx-auto relative px-4 sm:px-12">
          
          {/* Main content display box */}
          <div className="bg-white rounded-3xl p-8 sm:p-12 shadow-xl border border-slate-100 relative overflow-hidden">
            
            {/* Background watermarked quote icon */}
            <Quote className="absolute -top-6 -right-6 h-32 w-32 text-slate-100 pointer-events-none select-none" />

            {/* Slide active content */}
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, x: 15 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -15 }}
                transition={{ duration: 0.3 }}
                className="space-y-6 relative z-10"
              >
                {/* Star rating stars block */}
                <div id={`testimonial-stars-${currentIndex}`} className="flex items-center space-x-1 text-amber-500">
                  {Array.from({ length: TESTIMONIALS[currentIndex].rating }).map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-current" />
                  ))}
                </div>

                {/* Actual quote description */}
                <p className="text-lg sm:text-2xl font-serif italic text-slate-800 leading-relaxed">
                  "{TESTIMONIALS[currentIndex].quote}"
                </p>

                {/* Name and Designation */}
                <div className="border-t border-slate-100 pt-6 flex items-center justify-between">
                  <div>
                    <h4 className="font-bold text-base text-slate-900">
                      {TESTIMONIALS[currentIndex].clientName}
                    </h4>
                    {TESTIMONIALS[currentIndex].role && (
                      <span className="text-xs font-semibold text-slate-400 uppercase tracking-widest block mt-0.5">
                        {TESTIMONIALS[currentIndex].role}
                      </span>
                    )}
                  </div>
                  
                  {/* Absolute index pill */}
                  <div className="font-mono text-xs font-bold text-slate-400 bg-slate-50 px-3 py-1 rounded-full border border-slate-100">
                    {currentIndex + 1} / {TESTIMONIALS.length}
                  </div>
                </div>

              </motion.div>
            </AnimatePresence>

          </div>

          {/* Quick Buttons Nav arrows */}
          <div className="absolute top-1/2 -translate-y-1/2 left-0 right-0 justify-between items-center hidden sm:flex pointer-events-none">
            
            {/* Left Prev Arrow */}
            <button
              id="testimonial-prev-arrow"
              onClick={prevSlide}
              className="bg-white hover:bg-slate-900 hover:text-white p-3.5 rounded-full shadow-lg border border-slate-100 transition-all pointer-events-auto active:scale-95 cursor-pointer -translate-x-1/2"
              aria-label="Previous quote"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            {/* Right Next Arrow */}
            <button
              id="testimonial-next-arrow"
              onClick={nextSlide}
              className="bg-white hover:bg-slate-900 hover:text-white p-3.5 rounded-full shadow-lg border border-slate-100 transition-all pointer-events-auto active:scale-95 cursor-pointer translate-x-1/2"
              aria-label="Next quote"
            >
              <ChevronRight className="h-5 w-5" />
            </button>

          </div>

          {/* Mobile indicator dots */}
          <div className="flex justify-center items-center space-x-2 mt-8 sm:hidden">
            {TESTIMONIALS.map((_, i) => (
              <button
                key={i}
                id={`testimonial-dot-${i}`}
                onClick={() => setCurrentIndex(i)}
                className={`w-2.5 h-2.5 rounded-full transition-all cursor-pointer ${
                  currentIndex === i ? 'bg-amber-500 w-6' : 'bg-slate-300'
                }`}
                aria-label={`Go to slide ${i + 1}`}
              />
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}

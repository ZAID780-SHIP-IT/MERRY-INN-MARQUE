import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  HeartHandshake, 
  Briefcase, 
  Cake, 
  Tent, 
  Sparkles, 
  Armchair, 
  Utensils, 
  Volume2,
  ArrowRight
} from 'lucide-react';
import { SERVICES } from '../data';
import { Service } from '../types';

export default function Services() {
  const [filter, setFilter] = useState<'all' | 'tent' | 'setup' | 'decor'>('all');

  const categories = [
    { id: 'all', label: 'All Services' },
    { id: 'tent', label: 'Marquees & Tents' },
    { id: 'setup', label: 'Event Setups' },
    { id: 'decor', label: 'Decor & Arrangements' },
  ];

  const filteredServices = SERVICES.filter(service => {
    if (filter === 'all') return true;
    return service.category === filter;
  });

  const getIcon = (iconName: string, className: string = "h-6 w-6") => {
    switch (iconName) {
      case 'HeartHandshake': return <HeartHandshake className={className} />;
      case 'Briefcase': return <Briefcase className={className} />;
      case 'Cake': return <Cake className={className} />;
      case 'Tent': return <Tent className={className} />;
      case 'Sparkles': return <Sparkles className={className} />;
      case 'Armchair': return <Armchair className={className} />;
      case 'Utensils': return <Utensils className={className} />;
      case 'Volume2': return <Volume2 className={className} />;
      default: return <Tent className={className} />;
    }
  };

  const handleScrollToQuote = (e: React.MouseEvent, serviceTitle: string) => {
    e.preventDefault();
    const element = document.querySelector('#quote-builder');
    if (element) {
      // Find event type selector or input inside Quote Estimator if applicable
      const selectElement = document.getElementById('quote-event-type') as HTMLSelectElement;
      if (selectElement) {
        if (serviceTitle.includes('Wedding')) {
          selectElement.value = 'wedding';
        } else if (serviceTitle.includes('Corporate')) {
          selectElement.value = 'corporate';
        } else if (serviceTitle.includes('Birthday') || serviceTitle.includes('Party')) {
          selectElement.value = 'party';
        } else {
          selectElement.value = 'other';
        }
        // Dispatch change event to trigger state updates in QuoteBuilder
        selectElement.dispatchEvent(new Event('change', { bubbles: true }));
      }
      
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
    <section id="services" className="py-24 bg-slate-50 text-slate-900 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-amber-600 font-semibold tracking-wider text-xs uppercase block mb-3 font-sans">
            Our Elite Offerings
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-slate-900 tracking-tight mb-4">
            Premium Marquee & Event Rental Services
          </h2>
          <div className="h-1 w-20 bg-amber-500 mx-auto rounded-full mb-6" />
          <p className="text-slate-600 font-sans text-base sm:text-lg leading-relaxed">
            We provide high-quality marquees, wedding tents, stage arrangements, sound engineering, catering spaces, and all-round event execution to make your special occasions magnificent.
          </p>
        </div>

        {/* Categories Tab Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setFilter(cat.id as any)}
              className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 cursor-pointer ${
                filter === cat.id
                  ? 'bg-slate-900 text-amber-400 font-bold shadow-md shadow-slate-900/10'
                  : 'bg-white text-slate-600 hover:text-slate-900 border border-slate-200 hover:border-slate-300'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Grid Display of Services */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredServices.map((service: Service) => (
              <motion.div
                key={service.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 border border-slate-200/60 flex flex-col justify-between"
              >
                {/* Optional Service Image Banner */}
                {service.imageUrl ? (
                  <div className="relative h-56 overflow-hidden">
                    <img 
                      src={service.imageUrl} 
                      alt={service.title} 
                      className="w-full h-full object-cover object-center transition-transform duration-500 hover:scale-110"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-4 left-4 bg-slate-900/90 text-amber-400 p-2.5 rounded-xl shadow-md border border-slate-700/50">
                      {getIcon(service.iconName, "h-5 w-5")}
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 via-transparent to-transparent" />
                  </div>
                ) : (
                  <div className="p-6 pb-2 pt-8 flex items-start justify-between">
                    <div className="bg-amber-100 text-amber-700 p-3.5 rounded-2xl inline-block shadow-inner">
                      {getIcon(service.iconName, "h-6 w-6")}
                    </div>
                  </div>
                )}

                {/* Service Content */}
                <div className="p-6 flex-grow flex flex-col justify-between">
                  <div>
                    <h3 className="font-serif font-bold text-xl text-slate-900 mb-3 block">
                      {service.title}
                    </h3>
                    <p className="text-slate-600 text-sm leading-relaxed mb-6 font-sans">
                      {service.description}
                    </p>
                  </div>

                  {/* Build Quotation Link Trigger */}
                  <div className="border-t border-slate-100 pt-4 flex items-center justify-between">
                    <span className="text-xs font-semibold uppercase text-slate-400 tracking-wider">
                      {service.category === 'tent' ? 'Structural Tent' : service.category === 'setup' ? 'Setup Service' : 'Arrangements'}
                    </span>
                    <button
                      onClick={(e) => handleScrollToQuote(e, service.title)}
                      className="text-amber-600 hover:text-slate-900 font-bold text-sm inline-flex items-center space-x-1 hover:underline cursor-pointer group"
                    >
                      <span>Estimate cost</span>
                      <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}

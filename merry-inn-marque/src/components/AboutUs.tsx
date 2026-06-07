import { motion } from 'motion/react';
import { Sparkles, Calendar, BadgeCheck, Shield } from 'lucide-react';
import { BUSINESS_INFO, HERO_IMAGE, WEDDING_STAGE_IMAGE } from '../data';

export default function AboutUs() {
  const stats = [
    { value: '10+', label: 'Years Experience' },
    { value: '1,500+', label: 'Successful Events' },
    { value: '100%', label: 'On-Time Setup' },
    { value: '24/7', label: 'Support & Dispatch' },
  ];

  return (
    <section id="about" className="py-24 bg-slate-900 text-white relative overflow-hidden">
      {/* Visual glowing background points */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left panel: Media Grid (5 Cols) */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-3xl overflow-hidden border-2 border-slate-800 shadow-2xl">
              <img 
                src={WEDDING_STAGE_IMAGE} 
                alt="Luxurious wedding stage decorator layout" 
                className="w-full h-[450px] object-cover filter brightness-90 saturate-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 to-transparent" />
              
              {/* Overlapping Floating Stats Card */}
              <div className="absolute bottom-6 left-6 right-6 bg-slate-950/90 border border-slate-800 p-5 rounded-2xl backdrop-blur-sm">
                <div className="flex items-center space-x-3 text-amber-500 mb-2">
                  <Sparkles className="h-5 w-5 animate-spin-slow" />
                  <span className="font-serif font-bold text-sm tracking-widest text-white uppercase">Merry Inn Quality</span>
                </div>
                <p className="text-xs text-slate-400 font-sans leading-relaxed">
                  Every marquee fabric is washed, sanitised, and structurally tested before every client deployment.
                </p>
              </div>
            </div>

            {/* Behind layout block element */}
            <div className="absolute -top-4 -left-4 w-24 h-24 bg-amber-500/10 rounded-2xl -z-10" />
            <div className="absolute -bottom-4 -right-4 w-40 h-40 bg-indigo-500/10 rounded-3xl -z-10" />
          </div>

          {/* Right panel: Descriptive text, quotes, and stats counter (7 Cols) */}
          <div className="lg:col-span-7 lg:pl-6 space-y-8">
            <div className="space-y-4">
              <span className="text-amber-400 font-semibold tracking-wider text-xs uppercase block font-sans">
                About Our Marquee Company
              </span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold tracking-tight text-white">
                Crafting Majestic Milestones <br />
                Since Day One
              </h2>
              <div className="h-1 w-20 bg-amber-500 rounded-full my-4" />
            </div>

            <p className="text-slate-300 font-sans text-base sm:text-lg leading-relaxed font-light">
              At <strong className="text-amber-400 font-semibold">Merry Inn Marque</strong>, we specialize in creating unforgettable event experiences. With years of experience in the marquee and event management industry, we are committed to delivering reliable, elegant, and professional layouts.
            </p>

            <p className="text-slate-400 font-sans text-sm sm:text-base leading-relaxed">
              Whether you are organizing a fairytale royal wedding, a sleek high-tech corporate conference, a garden spring festival, or a cozy private anniversary, our skilled engineers assemble optimal architectural setups suited to face any weather condition.
            </p>

            {/* Stats count-grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4">
              {stats.map((stat, i) => (
                <div 
                  key={stat.label} 
                  id={`about-stat-${i}`}
                  className="bg-slate-950/50 border border-slate-800/80 p-4 rounded-xl text-center"
                >
                  <div className="text-2xl sm:text-3xl font-mono font-black text-amber-400 mb-1">{stat.value}</div>
                  <div className="text-[10px] text-slate-500 uppercase tracking-widest font-semibold">{stat.label}</div>
                </div>
              ))}
            </div>

            {/* Micro assurances points */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-slate-800 pt-6">
              <div className="flex items-start space-x-3">
                <div className="bg-amber-500/10 text-amber-400 p-2 rounded-lg mt-0.5">
                  <Shield className="h-4 w-4" />
                </div>
                <div>
                  <h4 className="font-semibold text-sm text-slate-200">Wind & Weather Resistant</h4>
                  <p className="text-xs text-slate-500">Tension-anchored support rigs suited for up to 60 km/h wind loads.</p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <div className="bg-amber-500/10 text-amber-400 p-2 rounded-lg mt-0.5">
                  <BadgeCheck className="h-4 w-4" />
                </div>
                <div>
                  <h4 className="font-semibold text-sm text-slate-200">Tailored Configurations</h4>
                  <p className="text-xs text-slate-500">Endless modular variations of linings, window flaps, and panels.</p>
                </div>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}

import { motion } from 'motion/react';
import { 
  Gem, 
  HardHat, 
  BadgeDollarSign, 
  Palette, 
  Clock, 
  PhoneCall, 
  CheckCircle2 
} from 'lucide-react';
import { WHY_CHOOSE_US } from '../data';

export default function WhyChooseUs() {
  const getIcon = (iconName: string, className: string = "h-6 w-6 text-amber-500") => {
    switch (iconName) {
      case 'Gem': return <Gem className={className} />;
      case 'HardHat': return <HardHat className={className} />;
      case 'BadgeDollarSign': return <BadgeDollarSign className={className} />;
      case 'Palette': return <Palette className={className} />;
      case 'Clock': return <Clock className={className} />;
      case 'PhoneCall': return <PhoneCall className={className} />;
      default: return <CheckCircle2 className={className} />;
    }
  };

  return (
    <section id="why-us" className="py-24 bg-white text-slate-900 border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-amber-600 font-semibold tracking-wider text-xs uppercase block mb-3 font-sans">
            Our Guarantee
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold tracking-tight text-slate-900 mb-4">
            Why Choose Us?
          </h2>
          <div className="h-1 w-20 bg-amber-500 mx-auto rounded-full mb-6" />
          <p className="text-slate-600 font-sans text-base sm:text-lg leading-relaxed">
            With years of experience delivering premium marquee settings, we provide unmatched quality and robust performance you can trust.
          </p>
        </div>

        {/* Features Bento/Grid layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {WHY_CHOOSE_US.map((item, index) => (
            <motion.div
              key={item.title}
              id={`why-us-card-${index}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="p-8 rounded-2xl bg-slate-50 border border-slate-100/80 hover:bg-slate-900 hover:text-white transition-all duration-300 group shadow-sm hover:shadow-lg flex flex-col justify-start"
            >
              {/* Icon slot */}
              <div className="mb-6 p-4 bg-white rounded-xl inline-block shadow-inner group-hover:bg-slate-800 transition-colors">
                {getIcon(item.iconName)}
              </div>

              {/* Title & Desc */}
              <h3 className="text-xl font-bold font-serif mb-3 text-slate-900 group-hover:text-amber-400 transition-colors">
                {item.title}
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed group-hover:text-slate-300 transition-colors font-sans">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Direct Trust Bullet Ribbon */}
        <div className="mt-16 bg-slate-50 border border-slate-200/60 p-6 rounded-2xl flex flex-col sm:flex-row items-center justify-around gap-6 text-center text-slate-800 font-semibold font-mono text-xs uppercase tracking-wider">
          <div className="flex items-center space-x-2">
            <CheckCircle2 className="h-5 w-5 text-emerald-500 flex-shrink-0" />
            <span>Premium Materials only</span>
          </div>
          <div className="h-px w-8 sm:w-px sm:h-5 bg-slate-200" />
          <div className="flex items-center space-x-2">
            <CheckCircle2 className="h-5 w-5 text-emerald-500 flex-shrink-0" />
            <span>24/7 Deployment Dispatch</span>
          </div>
          <div className="h-px w-8 sm:w-px sm:h-5 bg-slate-200" />
          <div className="flex items-center space-x-2">
            <CheckCircle2 className="h-5 w-5 text-emerald-500 flex-shrink-0" />
            <span>Certified Safety Anchors</span>
          </div>
        </div>

      </div>
    </section>
  );
}

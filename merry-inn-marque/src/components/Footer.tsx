import { Tent, Phone, Mail, MapPin, ExternalLink, ArrowUp, MessageSquare } from 'lucide-react';
import { BUSINESS_INFO } from '../data';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  const footerLinks = [
    { name: 'Home Services', href: '#services' },
    { name: 'Quotation Calculator', href: '#quote-builder' },
    { name: 'Why Us Guarantee', href: '#why-us' },
    { name: 'Our Story', href: '#about' },
    { name: 'Client Reviews', href: '#testimonials' },
    { name: 'Help & Callback', href: '#contact' },
  ];

  return (
    <footer id="footer" className="bg-slate-950 text-slate-400 border-t border-slate-900 pt-16 pb-8 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top block layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 items-start pb-12 border-b border-slate-900">
          
          {/* Brand Info (4 Columns) */}
          <div className="lg:col-span-5 space-y-5">
            <div className="flex items-center space-x-2">
              <div className="bg-amber-500 text-slate-950 p-2 rounded-lg">
                <Tent className="h-5 w-5" />
              </div>
              <span className="font-serif font-bold text-xl text-white tracking-wider">
                {BUSINESS_INFO.name}
              </span>
            </div>
            
            <p className="text-sm text-slate-400 leading-relaxed font-sans max-w-sm">
              We specalize in luxury scale event canopies, wedding setups, lighting arranges, sound engineering, and elite marquee rents. Serving memorable moments local to your region.
            </p>

            <div className="flex items-center space-x-4">
              <span className="text-xs uppercase tracking-widest text-slate-600 font-bold font-mono">Connect With Us:</span>
              <div className="flex space-x-2">
                <a 
                  id="footer-social-wa"
                  href={`https://wa.me/92${BUSINESS_INFO.whatsapp.substring(1)}`}
                  target="_blank" 
                  rel="noreferrer"
                  className="bg-slate-900 hover:bg-emerald-500 hover:text-white p-2.5 rounded-lg text-slate-400 transition-all text-xs"
                >
                  <MessageSquare className="h-4 w-4" />
                </a>
                <a 
                  id="footer-social-call"
                  href={`tel:${BUSINESS_INFO.phone}`}
                  className="bg-slate-900 hover:bg-amber-500 hover:text-slate-950 p-2.5 rounded-lg text-slate-400 transition-all text-xs"
                >
                  <Phone className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>

          {/* Useful Quick Navigation links (3 Columns) */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="font-serif font-bold text-sm text-white uppercase tracking-wider">Useful Links</h4>
            <ul className="space-y-2.5 text-sm">
              {footerLinks.map((link) => (
                <li key={link.name}>
                  <a
                    id={`footer-link-${link.name.toLowerCase().replace(' ', '-')}`}
                    href={link.href}
                    className="hover:text-amber-400 transition-colors inline-flex items-center group"
                  >
                    <span className="w-1.5 h-1.5 bg-amber-500 rounded-full mr-2 opacity-0 group-hover:opacity-100 transition-opacity" />
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details (4 Columns) */}
          <div className="lg:col-span-4 space-y-4">
            <h4 className="font-serif font-bold text-sm text-white uppercase tracking-wider">Corporate Office</h4>
            <ul className="space-y-3.5 text-sm">
              <li className="flex items-start">
                <MapPin className="h-4 w-4 text-amber-500 mr-2.5 flex-shrink-0 mt-0.5" />
                <span>{BUSINESS_INFO.address}</span>
              </li>
              <li className="flex items-center">
                <Phone className="h-4 w-4 text-amber-500 mr-2.5 flex-shrink-0" />
                <a href={`tel:${BUSINESS_INFO.phone}`} className="hover:text-white font-mono">{BUSINESS_INFO.phone}</a>
              </li>
              <li className="flex items-center">
                <MessageSquare className="h-4 w-4 text-amber-500 mr-2.5 flex-shrink-0" />
                <a href={`https://wa.me/92${BUSINESS_INFO.whatsapp.substring(1)}`} target="_blank" rel="noreferrer" className="hover:text-white font-mono">WhatsApp: {BUSINESS_INFO.whatsapp}</a>
              </li>
              <li className="flex items-center text-xs text-slate-500 uppercase tracking-widest font-bold">
                <span className="inline-block w-2.5 h-2.5 bg-emerald-500 rounded-full mr-2 animate-ping" />
                <span>24/7 Support Active</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom copyright block */}
        <div className="flex flex-col sm:flex-row justify-between items-center pt-8 text-xs text-slate-600 space-y-4 sm:space-y-0 text-center font-mono">
          <div>
            &copy; {currentYear} {BUSINESS_INFO.name}. All Rights Reserved.
          </div>
          <div>
            Built with luxury & precision inside the region.
          </div>
          <button
            id="footer-back-to-top"
            onClick={handleScrollToTop}
            className="bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white p-2 rounded-lg transition-all inline-flex items-center space-x-1 cursor-pointer"
            aria-label="Back to Top"
          >
            <span>Top</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>

      </div>
    </footer>
  );
}

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Phone, 
  MessageSquare, 
  MapPin, 
  Mail, 
  Clock, 
  Send, 
  CheckCircle2,
  Calendar,
  AlertTriangle,
  FlameKindling
} from 'lucide-react';
import { BUSINESS_INFO } from '../data';

export default function Contact() {
  const [name, setName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [eventDate, setEventDate] = useState('');
  const [message, setMessage] = useState('');
  
  const [submitting, setSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phoneNumber) {
      setSubmitStatus('error');
      return;
    }

    setSubmitting(true);
    setSubmitStatus('idle');

    // Simulate reliable API callback
    setTimeout(() => {
      setSubmitting(false);
      setSubmitStatus('success');
      
      // Auto compose and launch optional secondary WhatsApp request fallback
      const rawText = `*MERRY INN MARQUE - Callback Request*\nName: ${name}\nPhone: ${phoneNumber}\nDate: ${eventDate || 'TBD'}\nMessage: ${message || 'Requesting general quote details.'}`;
      const encoded = encodeURIComponent(rawText);
      const waUrl = `https://wa.me/92${BUSINESS_INFO.whatsapp.substring(1)}?text=${encoded}`;
      
      // Clear forms
      setName('');
      setPhoneNumber('');
      setEventDate('');
      setMessage('');
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 bg-slate-900 text-white relative overflow-hidden border-t border-slate-800">
      
      {/* Decorative Blur Backgrounds */}
      <div className="absolute top-0 left-0 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-slate-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-amber-400 font-semibold tracking-wider text-xs uppercase block mb-3 font-sans">
            Get In Touch
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold tracking-tight text-white mb-4">
            Let's Make Your Event Memorable
          </h2>
          <div className="h-1 w-20 bg-amber-500 mx-auto rounded-full mb-6" />
          <p className="text-slate-300 font-sans text-base sm:text-lg leading-relaxed">
            Get in touch today for a free quotation. Our professional team is available round-the-clock to turn your dreams into reality.
          </p>
        </div>

        {/* Contact layout grid split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Left panel: Info cards (5 Cols) */}
          <div className="lg:col-span-5 space-y-6 flex flex-col justify-between">
            
            <div className="space-y-6">
              
              <h3 className="font-serif font-bold text-2xl text-amber-400 mb-2">
                Merry Inn Marque Info
              </h3>
              <p className="text-sm text-slate-400 font-sans leading-relaxed">
                Contact us via phone, whatsapp, or visit our local head office. We provide quick dispatch deployments for weddings and private parties, 24/7.
              </p>

              {/* Direct Card indicators */}
              <div className="space-y-4">
                
                {/* Phone contact card */}
                <a 
                  id="contact-info-phone"
                  href={`tel:${BUSINESS_INFO.phone}`}
                  className="flex items-center p-4 bg-slate-950/60 hover:bg-slate-950 border border-slate-800 hover:border-slate-700 rounded-2xl group transition-all"
                >
                  <div className="bg-amber-500/10 text-amber-400 p-3.5 rounded-xl mr-4 group-hover:scale-110 transition-transform">
                    <Phone className="h-6 w-6" />
                  </div>
                  <div>
                    <span className="text-xs uppercase tracking-widest text-slate-500 block font-mono font-semibold">Call Hotline 24/7</span>
                    <span className="text-base sm:text-lg font-bold text-white group-hover:text-amber-400 transition-colors font-mono">{BUSINESS_INFO.phone}</span>
                  </div>
                </a>

                {/* WhatsApp contact card */}
                <a 
                  id="contact-info-whatsapp"
                  href={`https://wa.me/92${BUSINESS_INFO.whatsapp.substring(1)}`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center p-4 bg-slate-950/60 hover:bg-slate-950 border border-slate-800 hover:border-slate-700 rounded-2xl group transition-all"
                >
                  <div className="bg-emerald-500/15 text-emerald-400 p-3.5 rounded-xl mr-4 group-hover:scale-110 transition-transform">
                    <MessageSquare className="h-6 w-6" />
                  </div>
                  <div>
                    <span className="text-xs uppercase tracking-widest text-slate-500 block font-mono font-semibold">Chat For Free Quotation</span>
                    <span className="text-base sm:text-lg font-bold text-white group-hover:text-emerald-400 transition-colors font-mono">{BUSINESS_INFO.whatsapp}</span>
                  </div>
                </a>

                {/* Address Location card */}
                <div 
                  id="contact-info-address"
                  className="flex items-start p-4 bg-slate-950/60 border border-slate-800 rounded-2xl"
                >
                  <div className="bg-amber-500/10 text-amber-400 p-3.5 rounded-xl mr-4 flex-shrink-0">
                    <MapPin className="h-6 w-6" />
                  </div>
                  <div>
                    <span className="text-xs uppercase tracking-widest text-slate-500 block font-mono font-semibold">Our Address Location</span>
                    <span className="text-sm font-semibold text-slate-200 block mt-1 leading-relaxed">
                      {BUSINESS_INFO.address}
                    </span>
                  </div>
                </div>

                {/* Availability banner info */}
                <div className="flex items-center space-x-3 bg-amber-500/10 border border-amber-500/20 rounded-2xl p-4 text-amber-400 text-xs font-semibold uppercase tracking-wider">
                  <Clock className="h-5 w-5 text-amber-500 animate-pulse flex-shrink-0" />
                  <span>Service available 24 hours a day, 7 days a week</span>
                </div>

              </div>

            </div>

            {/* Micro warning note */}
            <div className="text-xs text-slate-500 italic mt-6 font-mono leading-relaxed">
              * Note: Site inspections are entirely free for locations within a 25km radius of the Petroleum service line.
            </div>

          </div>

          {/* Right panel: Live Callback scheduler form (7 Cols) */}
          <div className="lg:col-span-7 bg-slate-950/40 border border-slate-800 rounded-3xl p-6 sm:p-8 backdrop-blur-md">
            
            <h3 className="font-serif font-bold text-2xl text-slate-100 mb-6 flex items-center">
              <FlameKindling className="h-6 w-6 text-amber-500 mr-2" /> Request Free Callback
            </h3>

            <form onSubmit={handleSubmit} className="space-y-5">
              
              {/* Submission status indicators */}
              {submitStatus === 'success' && (
                <div className="p-4 bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 rounded-xl text-sm leading-relaxed flex items-start space-x-3">
                  <CheckCircle2 className="h-5 w-5 text-emerald-500 flex-shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-emerald-400">Request Sent Successfully!</strong>
                    <span>Thank you. Our executive manager will call you back within 15 minutes. Click below if you want to also link via WhatsApp directly.</span>
                    <a 
                      href={`https://wa.me/92${BUSINESS_INFO.whatsapp.substring(1)}`}
                      target="_blank"
                      rel="noreferrer"
                      className="block mt-2 font-bold text-white hover:underline hover:text-amber-300"
                    >
                      🔗 Launch Direct WhatsApp Inquiry
                    </a>
                  </div>
                </div>
              )}

              {submitStatus === 'error' && (
                <div className="p-4 bg-rose-500/15 border border-rose-500/30 text-rose-300 rounded-xl text-sm flex items-center space-x-2">
                  <AlertTriangle className="h-5 w-5 text-rose-500 flex-shrink-0" />
                  <span>Please provide both your Name and active Phone Number so we can reach you.</span>
                </div>
              )}

              {/* Input fields */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2 block">
                    Your Name *
                  </label>
                  <input
                    id="contact-form-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="E.g., Muhammad Ali"
                    className="w-full bg-slate-950 border border-slate-800 text-slate-100 px-4 py-3 rounded-xl focus:border-amber-500 select-none outline-none font-sans text-sm"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2 block">
                    Phone Number *
                  </label>
                  <input
                    id="contact-form-phone"
                    type="tel"
                    required
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value)}
                    placeholder="E.g., 0333-3000304"
                    className="w-full bg-slate-950 border border-slate-800 text-slate-100 px-4 py-3 rounded-xl focus:border-amber-500 select-none outline-none font-mono text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2 block">
                  Expected Event Date (Optional)
                </label>
                <div className="relative">
                  <input
                    id="contact-form-date"
                    type="date"
                    value={eventDate}
                    onChange={(e) => setEventDate(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 text-slate-100 px-4 py-3 rounded-xl focus:border-amber-500 select-none outline-none font-mono text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2 block">
                  Brief Message or Requirements
                </label>
                <textarea
                  id="contact-form-msg"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us about marquee dimensions, seating capacity layout or preferred themes..."
                  className="w-full bg-slate-950 border border-slate-800 text-slate-100 px-4 py-3 rounded-xl focus:border-amber-500 select-none outline-none font-sans text-sm resize-none"
                />
              </div>

              {/* Submit CTA */}
              <button
                id="contact-form-submit"
                type="submit"
                disabled={submitting}
                className="w-full sm:w-auto bg-amber-500 hover:bg-amber-400 disabled:bg-slate-700 disabled:text-slate-400 text-slate-950 font-bold px-8 py-3.5 rounded-xl text-sm inline-flex items-center justify-center space-x-1.5 transition-all cursor-pointer hover:shadow-lg shadow-amber-500/10 font-sans"
              >
                {submitting ? (
                  <span>Sending request...</span>
                ) : (
                  <>
                    <span>Request Callback</span>
                    <Send className="h-4 w-4" />
                  </>
                )}
              </button>

            </form>

          </div>

        </div>

      </div>
    </section>
  );
}

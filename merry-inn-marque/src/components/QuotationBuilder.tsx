import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  Calculator, 
  MessageSquare, 
  Copy, 
  Check, 
  Coins, 
  Sparkles, 
  Users, 
  Calendar,
  Layers,
  HelpCircle,
  FileText
} from 'lucide-react';
import { BUSINESS_INFO, PRICING_RATES } from '../data';

export default function QuotationBuilder() {
  const [eventType, setEventType] = useState<'wedding' | 'corporate' | 'party' | 'other'>('wedding');
  const [guestCount, setGuestCount] = useState<number>(200);
  const [seatingStyle, setSeatingStyle] = useState<'standard' | 'vip'>('standard');
  const [cateringService, setCateringService] = useState<boolean>(true);
  const [lightingSetup, setLightingSetup] = useState<'standard' | 'premium' | 'none'>('standard');
  const [soundSystem, setSoundSystem] = useState<boolean>(true);
  const [stageDecoration, setStageDecoration] = useState<'basic' | 'premium' | 'none'>('premium');

  // Automatic estimation calculations
  const [bill, setBill] = useState({
    basePrice: 0,
    sizeName: '',
    seatingPrice: 0,
    cateringPrice: 0,
    lightingPrice: 0,
    soundPrice: 0,
    stagePrice: 0,
    total: 0
  });

  const [copied, setCopied] = useState(false);

  useEffect(() => {
    // Determine suggested size based on guests
    let sizeKey: 'small' | 'medium' | 'large' | 'executive' = 'medium';
    if (guestCount < 150) sizeKey = 'small';
    else if (guestCount <= 300) sizeKey = 'medium';
    else if (guestCount <= 600) sizeKey = 'large';
    else sizeKey = 'executive';

    const sizeDetails = PRICING_RATES.marqueeSizes[sizeKey];
    const eventBase = PRICING_RATES.events[eventType].base;
    
    // 1. Structural base price
    const basePrice = Math.round(eventBase * sizeDetails.multiplier);
    
    // 2. Seating total
    const seatingRate = PRICING_RATES.seating[seatingStyle];
    const seatingPrice = guestCount * seatingRate;

    // 3. Catering staging tent
    const cateringPrice = cateringService ? PRICING_RATES.cateringTent : 0;

    // 4. Lighting rent
    const lightingPrice = lightingSetup !== 'none' ? PRICING_RATES.lighting[lightingSetup] : 0;

    // 5. Sound arrangement
    const soundPrice = soundSystem ? PRICING_RATES.sound : 0;

    // 6. Stage design and floral decoration
    const stagePrice = stageDecoration !== 'none' ? PRICING_RATES.stage[stageDecoration] : 0;

    const total = basePrice + seatingPrice + cateringPrice + lightingPrice + soundPrice + stagePrice;

    setBill({
      basePrice,
      sizeName: sizeDetails.name,
      seatingPrice,
      cateringPrice,
      lightingPrice,
      soundPrice,
      stagePrice,
      total
    });
  }, [eventType, guestCount, seatingStyle, cateringService, lightingSetup, soundSystem, stageDecoration]);

  const rawWhatsAppMsg = `*MERRY INN MARQUE - Quotation Request*
-----------------------------
*Event Category:* ${PRICING_RATES.events[eventType].name}
*Expected Guests:* ${guestCount} people
*Required Structure:* ${bill.sizeName}
*Seating Type:* ${seatingStyle === 'vip' ? 'VIP Luxury Sofas & Tiffany Chairs' : 'Standard Banquet Chairs & Tables'}
*Catering Tent:* ${cateringService ? 'Yes (Separate Dining Prep Setup)' : 'No'}
*Ambient Lighting:* ${lightingSetup === 'premium' ? 'Premium Twilight Sparkle & Uplights' : lightingSetup === 'standard' ? 'Standard Elegant Warm Lighting' : 'None'}
*Sound System:* ${soundSystem ? 'Yes (Pro Sound & Mics)' : 'No'}
*Stage & Backdrops:* ${stageDecoration === 'premium' ? 'Luxury Floral Canopy Stage' : stageDecoration === 'basic' ? 'Elegant Standard Backdrop Stage' : 'None'}
-----------------------------
*Estimated Planning Budget:* PKR ${bill.total.toLocaleString()}
-----------------------------
Please review and provide a detailed contract quotation. Thank you!`;

  const handleCopy = () => {
    navigator.clipboard.writeText(rawWhatsAppMsg);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleWhatsAppRedirect = () => {
    const encoded = encodeURIComponent(rawWhatsAppMsg);
    const whatsappUrl = `https://wa.me/92${BUSINESS_INFO.whatsapp.substring(1)}?text=${encoded}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <section id="quote-builder" className="py-24 bg-slate-900 text-white relative overflow-hidden">
      {/* Dynamic graphic accents */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-indigo-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-amber-400 font-semibold tracking-wider text-xs uppercase block mb-3 font-sans">
            Plan Stress-Free
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold tracking-tight mb-4">
            Interactive Quotation Estimator
          </h2>
          <div className="h-1 w-20 bg-amber-500 mx-auto rounded-full mb-6" />
          <p className="text-slate-300 font-sans text-base sm:text-lg leading-relaxed">
            Configure your marquee event setup instantly. Select sizes, seat counts, and premium additions to see a live cost estimation, then send it to us for booking.
          </p>
        </div>

        {/* Builder Panel Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left panel: Input Forms (7 Cols) */}
          <div className="lg:col-span-7 bg-slate-950/60 border border-slate-800 rounded-3xl p-6 sm:p-8 backdrop-blur-md flex flex-col justify-between">
            
            <div className="space-y-6">
              {/* Event Type Grid */}
              <div>
                <label className="text-xs uppercase font-semibold text-slate-400 tracking-wider mb-3 block flex items-center">
                  <Calendar className="h-4 w-4 mr-1.5 text-amber-500" /> Event Category
                </label>
                <div id="quote-event-type-container" className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {(['wedding', 'corporate', 'party', 'other'] as const).map((type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setEventType(type)}
                      className={`py-3 px-2 rounded-xl text-center text-xs sm:text-sm font-semibold transition-all cursor-pointer border ${
                        eventType === type
                          ? 'bg-amber-500 text-slate-950 border-amber-500 shadow-md shadow-amber-500/20'
                          : 'bg-slate-900 text-slate-300 border-slate-800 hover:bg-slate-800/60'
                      }`}
                    >
                      {type === 'wedding' ? '💍 Wedding' : type === 'corporate' ? '💼 Corporate' : type === 'party' ? '🎉 Party' : '✨ Other'}
                    </button>
                  ))}
                </div>
                {/* Fallback hidden select for services triggers */}
                <select 
                  id="quote-event-type" 
                  className="hidden" 
                  value={eventType} 
                  onChange={(e) => setEventType(e.target.value as any)}
                >
                  <option value="wedding">wedding</option>
                  <option value="corporate">corporate</option>
                  <option value="party">party</option>
                  <option value="other">other</option>
                </select>
              </div>

              {/* Guest Count Slider */}
              <div className="bg-slate-900/50 p-5 rounded-2xl border border-slate-800">
                <div className="flex justify-between items-center mb-4">
                  <label className="text-xs uppercase font-semibold text-slate-400 tracking-wider flex items-center">
                    <Users className="h-4 w-4 mr-1.5 text-amber-500" /> Expected Guests
                  </label>
                  <span className="font-mono text-xl font-bold text-amber-400 bg-amber-500/10 px-3 py-1 rounded-lg">
                    {guestCount} people
                  </span>
                </div>
                <input
                  type="range"
                  min="50"
                  max="1200"
                  step="25"
                  value={guestCount}
                  onChange={(e) => setGuestCount(Number(e.target.value))}
                  className="w-full accent-amber-500 h-2 bg-slate-800 rounded-lg cursor-pointer"
                />
                <div className="flex justify-between text-xs text-slate-500 mt-2 font-mono">
                  <span>50 Guests</span>
                  <span>500 Guests</span>
                  <span>1200+ Guests</span>
                </div>
                <div className="mt-3 text-xs text-slate-400 italic font-mono flex items-center">
                  <Layers className="h-3 w-3 mr-1 text-slate-500" /> Suggested structure: <strong className="text-slate-300 ml-1">{bill.sizeName}</strong>
                </div>
              </div>

              {/* Main Seating Quality Tab */}
              <div>
                <label className="text-xs uppercase font-semibold text-slate-400 tracking-wider mb-2.5 block">
                  VIP Seating & Furniture Quality
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <button
                    type="button"
                    onClick={() => setSeatingStyle('standard')}
                    className={`p-4 rounded-xl border text-left transition-all cursor-pointer ${
                      seatingStyle === 'standard'
                        ? 'bg-slate-900 border-amber-500/60 shadow-md ring-1 ring-amber-500/20'
                        : 'bg-slate-950 border-slate-800 hover:bg-slate-900/30'
                    }`}
                  >
                    <div className="flex justify-between items-start">
                      <span className="font-semibold text-slate-100 text-sm">Standard Banquet</span>
                      <span className="text-xs font-mono text-slate-400">PKR 150/guest</span>
                    </div>
                    <p className="text-xs text-slate-400 mt-1 leading-snug">
                      Classic clean tables, neat luxury tablecloth linings, banquet slipcovered chairs.
                    </p>
                  </button>

                  <button
                    type="button"
                    onClick={() => setSeatingStyle('vip')}
                    className={`p-4 rounded-xl border text-left transition-all cursor-pointer ${
                      seatingStyle === 'vip'
                        ? 'bg-slate-900 border-amber-500/60 shadow-md ring-1 ring-amber-500/20'
                        : 'bg-slate-950 border-slate-800 hover:bg-slate-900/30'
                    }`}
                  >
                    <div className="flex justify-between items-start">
                      <span className="font-semibold text-amber-300 text-sm flex items-center">
                        <Sparkles className="h-3.5 w-3.5 mr-1 text-amber-400 animate-pulse" /> VIP Executive
                      </span>
                      <span className="text-xs font-mono text-amber-400 bg-amber-500/10 px-1.5 py-0.5 rounded">PKR 400/guest</span>
                    </div>
                    <p className="text-xs text-slate-400 mt-1 leading-snug">
                      High-end luxury velvet sofas, gold metallic Tiffany structures, customized decor theme centerpieces.
                    </p>
                  </button>
                </div>
              </div>

              {/* Sub-Arrangements Toggles & Sliders */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                
                {/* Lighting Dropdown */}
                <div className="bg-slate-900/40 p-4 rounded-xl border border-slate-800">
                  <label className="text-xs font-semibold text-slate-300 uppercase tracking-wide block mb-2">
                    Lighting Arrangements
                  </label>
                  <select
                    value={lightingSetup}
                    onChange={(e) => setLightingSetup(e.target.value as any)}
                    className="w-full bg-slate-950 border border-slate-800 text-slate-100 px-3 py-2.5 rounded-lg text-sm focus:border-amber-500 outline-none"
                  >
                    <option value="standard">Standard Warm Ambient (PKR 15,000)</option>
                    <option value="premium">Premium Twilight Sparks & Chandeliers (PKR 45,000)</option>
                    <option value="none">Client-Sourced / None</option>
                  </select>
                </div>

                {/* Stage Decoration Dropdown */}
                <div className="bg-slate-900/40 p-4 rounded-xl border border-slate-800">
                  <label className="text-xs font-semibold text-slate-300 uppercase tracking-wide block mb-2">
                    Stage Setup & Backdrops
                  </label>
                  <select
                    value={stageDecoration}
                    onChange={(e) => setStageDecoration(e.target.value as any)}
                    className="w-full bg-slate-950 border border-slate-800 text-slate-100 px-3 py-2.5 rounded-lg text-sm focus:border-amber-500 outline-none"
                  >
                    <option value="premium">Grand Luxury Floral Stage (PKR 65,000)</option>
                    <option value="basic">Elegant Standard Backdrop Stage (PKR 25,000)</option>
                    <option value="none">No Stage Setup</option>
                  </select>
                </div>

              </div>

              {/* Additional Toggle switches */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                
                {/* Separate Dining Support Tent */}
                <button
                  type="button"
                  onClick={() => setCateringService(!cateringService)}
                  className={`flex items-center justify-between p-4 rounded-xl border text-left transition-all cursor-pointer ${
                    cateringService ? 'bg-slate-900/50 border-amber-500/40 text-slate-100' : 'bg-slate-950 border-slate-800/80 text-slate-400'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <div className={`w-5 h-5 rounded-md border flex items-center justify-center transition-all ${
                      cateringService ? 'bg-amber-500 border-amber-500 text-slate-950' : 'border-slate-700'
                    }`}>
                      {cateringService && <Check className="h-3.5 w-3.5 stroke-[4px]" />}
                    </div>
                    <div>
                      <span className="text-xs sm:text-sm font-semibold block">Catering Staging Area</span>
                      <span className="text-[10px] text-slate-400 block">+PKR 25,000 flat</span>
                    </div>
                  </div>
                </button>

                {/* Sound System Option */}
                <button
                  type="button"
                  onClick={() => setSoundSystem(!soundSystem)}
                  className={`flex items-center justify-between p-4 rounded-xl border text-left transition-all cursor-pointer ${
                    soundSystem ? 'bg-slate-900/50 border-amber-500/40 text-slate-100' : 'bg-slate-950 border-slate-800/80 text-slate-400'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <div className={`w-5 h-5 rounded-md border flex items-center justify-center transition-all ${
                      soundSystem ? 'bg-amber-500 border-amber-500 text-slate-950' : 'border-slate-700'
                    }`}>
                      {soundSystem && <Check className="h-3.5 w-3.5 stroke-[4px]" />}
                    </div>
                    <div>
                      <span className="text-xs sm:text-sm font-semibold block">Professional Sound System</span>
                      <span className="text-[10px] text-slate-400 block">+PKR 20,000 flat</span>
                    </div>
                  </div>
                </button>

              </div>
            </div>

            <div className="mt-8 pt-4 border-t border-slate-800 text-[11px] text-slate-500 leading-snug">
              ℹ Estimated price provides a mock roadmap budget to assist with party coordination. Accurate pricing involves detailed ground mapping and weather structural adjustments.
            </div>

          </div>

          {/* Right panel: Live Billing & WhatsApp CTA (5 Cols) */}
          <div className="lg:col-span-5 bg-gradient-to-b from-slate-950 to-slate-900 border-2 border-amber-500/30 rounded-3xl p-6 sm:p-8 flex flex-col justify-between shadow-2xl relative shadow-amber-500/5">
            <div>
              
              {/* Receipt Header */}
              <div className="flex justify-between items-center pb-6 border-b border-slate-800/80 mb-6">
                <div>
                  <h3 className="font-serif font-bold text-xl text-amber-400">Estimate Summary</h3>
                  <span className="text-xs text-slate-400">{BUSINESS_INFO.name}</span>
                </div>
                <div className="bg-amber-500/10 text-amber-400 p-2 rounded-xl">
                  <Calculator className="h-5 w-5" />
                </div>
              </div>

              {/* List of Billing details */}
              <div className="space-y-4 text-sm font-mono text-slate-300">
                <div className="flex justify-between">
                  <span className="text-slate-400">Marquee Structural Base:</span>
                  <span className="text-slate-100 font-semibold">PKR {bill.basePrice.toLocaleString()}</span>
                </div>
                
                <div className="flex justify-between pl-3 border-l-2 border-slate-800 text-xs">
                  <span className="text-slate-500">└ Size Config:</span>
                  <span className="text-slate-400 italic">{bill.sizeName.split('(')[0].trim()}</span>
                </div>

                <div className="flex justify-between">
                  <span className="text-slate-400">Seating ({guestCount} guests):</span>
                  <span className="text-slate-100 font-semibold">PKR {bill.seatingPrice.toLocaleString()}</span>
                </div>

                <div className="flex justify-between pl-3 border-l-2 border-slate-800 text-xs">
                  <span className="text-slate-500">└ Assembly Quality:</span>
                  <span className="text-slate-400 italic">{seatingStyle === 'vip' ? 'VIP Luxury Upholstery' : 'Standard Banquet'}</span>
                </div>

                {cateringService && (
                  <div className="flex justify-between">
                    <span className="text-slate-400">Catering Kitchen Setup:</span>
                    <span className="text-slate-100 font-semibold">PKR {bill.cateringPrice.toLocaleString()}</span>
                  </div>
                )}

                {lightingSetup !== 'none' && (
                  <div className="flex justify-between">
                    <span className="text-slate-400">Lighting setup:</span>
                    <span className="text-slate-100 font-semibold">PKR {bill.lightingPrice.toLocaleString()}</span>
                  </div>
                )}

                {soundSystem && (
                  <div className="flex justify-between">
                    <span className="text-slate-400">Sound System & Mics:</span>
                    <span className="text-slate-100 font-semibold">PKR {bill.soundPrice.toLocaleString()}</span>
                  </div>
                )}

                {stageDecoration !== 'none' && (
                  <div className="flex justify-between">
                    <span className="text-slate-400">Stage, Backdrops & Florals:</span>
                    <span className="text-slate-100 font-semibold">PKR {bill.stagePrice.toLocaleString()}</span>
                  </div>
                )}
              </div>

            </div>

            {/* Price Total & CTA Launcher */}
            <div className="mt-8 pt-6 border-t-2 border-dashed border-slate-800">
              {/* Total display box */}
              <div className="bg-slate-900/80 p-5 rounded-2xl border border-slate-800 text-center mb-6">
                <div className="text-slate-400 text-xs font-semibold uppercase tracking-wider mb-1.5 flex items-center justify-center">
                  <Coins className="h-4 w-4 mr-1 text-amber-500" /> Projected Total Estimate
                </div>
                <div className="text-3xl sm:text-4xl font-mono font-black text-amber-400 tracking-tight">
                  PKR {bill.total.toLocaleString()}
                </div>
                <div className="text-[10px] text-slate-500 mt-1 uppercase tracking-widest">
                  Valid locally in Rahim Yar Khan / Abu Dhabi Region
                </div>
              </div>

              {/* Action buttons */}
              <div className="space-y-3">
                <button
                  id="estimator-whatsapp-enquiry"
                  onClick={handleWhatsAppRedirect}
                  className="w-full bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold py-4 px-6 rounded-2xl inline-flex items-center justify-center space-x-2 transition-all duration-300 hover:scale-[1.02] active:scale-95 shadow-xl shadow-amber-500/10 cursor-pointer"
                >
                  <MessageSquare className="h-5 w-5" />
                  <span>Send Enquiry to WhatsApp</span>
                </button>

                <div className="grid grid-cols-2 gap-3">
                  <button
                    id="estimator-copy"
                    onClick={handleCopy}
                    className="bg-slate-900 hover:bg-slate-800 text-xs font-semibold py-3 px-4 rounded-xl border border-slate-800 inline-flex items-center justify-center space-x-1.5 transition-all text-slate-300 active:scale-95 cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="h-4 w-4 text-emerald-500" />
                        <span className="text-emerald-500">Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" />
                        <span>Copy Details</span>
                      </>
                    )}
                  </button>

                  <a
                    id="estimator-call"
                    href={`tel:${BUSINESS_INFO.phone}`}
                    className="bg-slate-900 hover:bg-slate-800 text-xs font-semibold py-3 px-4 rounded-xl border border-slate-800 inline-flex items-center justify-center space-x-1.5 transition-all text-slate-300 active:scale-95"
                  >
                    <FileText className="h-4 w-4 text-amber-500" />
                    <span>Call Hotline</span>
                  </a>
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

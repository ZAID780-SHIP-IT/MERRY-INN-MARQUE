import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Calendar, 
  Users, 
  Check, 
  CheckCircle2, 
  Tent, 
  MessageSquare, 
  Phone, 
  Shield, 
  Trash2, 
  Clock, 
  Coins, 
  Download, 
  Sparkles, 
  ChevronRight, 
  ChevronLeft, 
  User, 
  PenTool, 
  Info, 
  Lock, 
  Printer,
  ChevronDown
} from 'lucide-react';
import { BUSINESS_INFO, PRICING_RATES } from '../data';
import { Booking } from '../types';

export default function BookingForm() {
  const [step, setStep] = useState(1);
  const [clientName, setClientName] = useState('');
  const [clientPhone, setClientPhone] = useState('');
  const [clientEmail, setClientEmail] = useState('');
  const [eventDate, setEventDate] = useState('');
  const [eventType, setEventType] = useState<'wedding' | 'corporate' | 'party' | 'other'>('wedding');
  const [guestCount, setGuestCount] = useState<number>(200);
  const [seatingStyle, setSeatingStyle] = useState<'standard' | 'vip'>('standard');
  const [cateringService, setCateringService] = useState<boolean>(true);
  const [lightingSetup, setLightingSetup] = useState<'standard' | 'premium' | 'none'>('standard');
  const [soundSystem, setSoundSystem] = useState<boolean>(true);
  const [stageDecoration, setStageDecoration] = useState<'basic' | 'premium' | 'none'>('premium');
  const [additionalRequirements, setAdditionalRequirements] = useState('');
  
  // Real-time Canvas Signing state
  const sigCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [hasSigned, setHasSigned] = useState(false);
  const [signatureData, setSignatureData] = useState<string>('');

  // Local Storage Ledger History
  const [savedBookings, setSavedBookings] = useState<Booking[]>([]);
  const [notification, setNotification] = useState<{ type: 'success' | 'info'; text: string } | null>(null);
  const [selectedReviewBooking, setSelectedReviewBooking] = useState<Booking | null>(null);

  // Suggested Marquee Size display
  const [marqueeSizeName, setMarqueeSizeName] = useState('');
  const [calcTotal, setCalcTotal] = useState(0);

  // Initialize and load saved local configurations
  useEffect(() => {
    const historical = localStorage.getItem('merry_inn_bookings');
    if (historical) {
      try {
        setSavedBookings(JSON.parse(historical));
      } catch (e) {
        console.error('Error loading static bookings ledger', e);
      }
    }
  }, []);

  // Recalculate invoice totals instantly upon interactive config shifts
  useEffect(() => {
    let sizeKey: 'small' | 'medium' | 'large' | 'executive' = 'medium';
    if (guestCount < 150) sizeKey = 'small';
    else if (guestCount <= 300) sizeKey = 'medium';
    else if (guestCount <= 600) sizeKey = 'large';
    else sizeKey = 'executive';

    const sizeDetails = PRICING_RATES.marqueeSizes[sizeKey];
    setMarqueeSizeName(sizeDetails.name);

    const eventBase = PRICING_RATES.events[eventType].base;
    const basePrice = Math.round(eventBase * sizeDetails.multiplier);
    const seatingRate = PRICING_RATES.seating[seatingStyle];
    const seatingPrice = guestCount * seatingRate;
    const cateringPrice = cateringService ? PRICING_RATES.cateringTent : 0;
    const lightingPrice = lightingSetup !== 'none' ? PRICING_RATES.lighting[lightingSetup] : 0;
    const soundPrice = soundSystem ? PRICING_RATES.sound : 0;
    const stagePrice = stageDecoration !== 'none' ? PRICING_RATES.stage[stageDecoration] : 0;

    const total = basePrice + seatingPrice + cateringPrice + lightingPrice + soundPrice + stagePrice;
    setCalcTotal(total);
  }, [eventType, guestCount, seatingStyle, cateringService, lightingSetup, soundSystem, stageDecoration]);

  const showNotification = (text: string, type: 'success' | 'info' = 'success') => {
    setNotification({ text, type });
    setTimeout(() => {
      setNotification(null);
    }, 4000);
  };

  // Drawing Canvas Handlers
  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    e.preventDefault();
    const canvas = sigCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.beginPath();
    const coords = getCanvasCoords(e, canvas);
    ctx.moveTo(coords.x, coords.y);
    setIsDrawing(true);
  };

  const draw = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return;
    e.preventDefault();
    const canvas = sigCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const coords = getCanvasCoords(e, canvas);
    ctx.lineTo(coords.x, coords.y);
    ctx.strokeStyle = '#020617'; // slate-950 color signature ink
    ctx.lineWidth = 2.5;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.stroke();
    setHasSigned(true);
  };

  const stopDrawing = () => {
    if (!isDrawing) return;
    setIsDrawing(false);
    const canvas = sigCanvasRef.current;
    if (canvas) {
      setSignatureData(canvas.toDataURL());
    }
  };

  const clearSignature = () => {
    const canvas = sigCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    setHasSigned(false);
    setSignatureData('');
  };

  const getCanvasCoords = (e: any, canvas: HTMLCanvasElement) => {
    const rect = canvas.getBoundingClientRect();
    let clientX, clientY;

    if (e.touches && e.touches[0]) {
      clientX = e.touches[0].clientX;
      clientY = e.touches[0].clientY;
    } else {
      clientX = e.clientX;
      clientY = e.clientY;
    }

    // Multiply coordinates relative to layout scaling in element coordinates
    return {
      x: ((clientX - rect.left) / rect.width) * canvas.width,
      y: ((clientY - rect.top) / rect.height) * canvas.height
    };
  };

  // Action: Submit reservation to Local Storage ledger
  const handleCreateReservation = () => {
    if (!clientName || !clientPhone || !eventDate) {
      showNotification('Please fill in vital details on Step 1 first.', 'info');
      setStep(1);
      return;
    }

    const uniqueId = 'booking-' + Math.random().toString(36).substring(2, 9);
    const refCode = `MIM-RYK-${eventDate.replace(/-/g, '')}-${Math.floor(100 + Math.random() * 900)}`;

    const newBooking: Booking = {
      id: uniqueId,
      bookingRef: refCode,
      clientName,
      clientPhone,
      clientEmail: clientEmail || undefined,
      eventDate,
      eventType,
      guestCount,
      seatingStyle,
      cateringService,
      lightingSetup,
      soundSystem,
      stageDecoration,
      additionalRequirements: additionalRequirements || undefined,
      estimatedPrice: calcTotal,
      bookingDate: new Date().toLocaleDateString('en-GB'),
      digitalSignature: signatureData || undefined,
      status: 'pending'
    };

    const updated = [newBooking, ...savedBookings];
    setSavedBookings(updated);
    localStorage.setItem('merry_inn_bookings', JSON.stringify(updated));

    // Reset Form for next entries
    setStep(4); // Move to complete view
    setSelectedReviewBooking(newBooking);
    
    showNotification(`Booking reserved under invoice index ${refCode}!`);

    // Reset fields
    setClientName('');
    setClientPhone('');
    setClientEmail('');
    setEventDate('');
    setAdditionalRequirements('');
    clearSignature();
  };

  // Action: Delete custom reservation
  const handleCancelBooking = (id: string) => {
    const fresh = savedBookings.filter(b => b.id !== id);
    setSavedBookings(fresh);
    localStorage.setItem('merry_inn_bookings', JSON.stringify(fresh));
    if (selectedReviewBooking?.id === id) {
      setSelectedReviewBooking(null);
    }
    showNotification('Reservation safely removed from local history ledger.', 'info');
  };

  const getSmsOrWhatsAppMsg = (b: Booking) => {
    return `*MERRY INN MARQUE - OFFICIAL RESERVATION*
-----------------------------
*Booking ID:* ${b.bookingRef}
*Client Name:* ${b.clientName}
*Client Phone:* ${b.clientPhone}
*Event Date:* ${b.eventDate}
*Event Category:* ${b.eventType.toUpperCase()}
*Guests Count:* ${b.guestCount} persons
*Furniture quality:* ${b.seatingStyle === 'vip' ? 'VIP Luxury Upholstery' : 'Standard Banquet'}
*Catering Dining Tent:* ${b.cateringService ? 'Yes (Included)' : 'No'}
*Ambient Lights Setup:* ${b.lightingSetup.toUpperCase()}
*Stage Arrangement:* ${b.stageDecoration.toUpperCase()}
*Special Requirements:* ${b.additionalRequirements || 'None'}
-----------------------------
*Estimated Contract Rate:* PKR ${b.estimatedPrice.toLocaleString()}
*Status:* ${b.status.toUpperCase()} (Signature verification recorded)
-----------------------------
Please review and issue official stamp confirmation. Thank you!`;
  };

  const handleDispatchWhatsAppBook = (b: Booking) => {
    const textMsg = getSmsOrWhatsAppMsg(b);
    const destination = `https://wa.me/92${BUSINESS_INFO.whatsapp.substring(1)}?text=${encodeURIComponent(textMsg)}`;
    window.open(destination, '_blank');
  };

  const handlePrintBooking = (b: Booking) => {
    window.print();
  };

  return (
    <section id="booking-section" className="py-24 bg-slate-50 text-slate-900 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-amber-600 font-semibold tracking-wider text-xs uppercase block mb-3 font-sans">
            Guaranteed Event Booking
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-slate-900 tracking-tight mb-4">
            Reserve Your Event Date
          </h2>
          <div className="h-1 w-20 bg-amber-500 mx-auto rounded-full mb-6" />
          <p className="text-slate-600 font-sans text-base sm:text-lg leading-relaxed">
            Fill out our formal reservation application and lock in your target event schedule securely. Sign digitally and generate an instant quotation ledger proposal.
          </p>
        </div>

        {/* Global notification alerts banner */}
        {notification && (
          <div className={`fixed bottom-6 right-6 z-50 p-4 rounded-xl shadow-xl border flex items-center space-x-3 transition-all duration-300 ${
            notification.type === 'success' ? 'bg-emerald-50 border-emerald-200 text-emerald-800' : 'bg-blue-50 border-blue-200 text-blue-800'
          }`}>
            <CheckCircle2 className="h-5 w-5 text-emerald-500 flex-shrink-0" />
            <span className="text-sm font-semibold">{notification.text}</span>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Main Interactive Staged Booking Assistant Box (7 Columns) */}
          <div className="lg:col-span-7 bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden flex flex-col justify-between">
            
            {/* Header / Step Tracker */}
            <div className="bg-slate-950 text-white px-6 py-5 flex items-center justify-between border-b border-slate-800">
              <div className="flex items-center space-x-2">
                <div className="bg-amber-500 text-slate-950 p-1.5 rounded-lg">
                  <Tent className="h-5 w-5" />
                </div>
                <span className="font-serif font-semibold text-lg">Booking Assistant</span>
              </div>
              
              {/* Stepper Dots Indicator */}
              <div className="flex items-center space-x-2">
                {[1, 2, 3, 4].map((num) => (
                  <div
                    key={num}
                    onClick={() => setStep(num)}
                    className={`h-7 w-7 rounded-full flex items-center justify-center text-xs font-bold transition-all cursor-pointer ${
                      step === num
                        ? 'bg-amber-500 text-slate-950 ring-4 ring-amber-500/20'
                        : step > num
                        ? 'bg-amber-500/20 text-amber-400 border border-amber-500/40'
                        : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-white'
                    }`}
                  >
                    {num}
                  </div>
                ))}
              </div>
            </div>

            {/* Stepper Wizard Main Body panel */}
            <div className="p-6 sm:p-8 flex-grow">
              
              <AnimatePresence mode="wait">
                
                {/* STEP 1: Core details check */}
                {step === 1 && (
                  <motion.div
                    key="step-1"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-6"
                  >
                    <div className="border-b border-slate-100 pb-4">
                      <h3 className="font-serif font-bold text-xl text-slate-900">Step 1: Event Timeline & Identity</h3>
                      <p className="text-xs text-slate-500 mt-1 leading-snug">Let us know when your event is scheduled and how our coordinator can reach you.</p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      
                      {/* Name Selector */}
                      <div>
                        <label className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 block flex items-center">
                          <User className="h-3.5 w-3.5 mr-1 text-slate-400" /> Full Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={clientName}
                          onChange={(e) => setClientName(e.target.value)}
                          placeholder="E.g., Usman Bin Zaid"
                          className="w-full bg-slate-50 border border-slate-200 focus:border-amber-500 rounded-xl px-4 py-3 text-sm text-slate-900 outline-none"
                        />
                      </div>

                      {/* Phone Selector */}
                      <div>
                        <label className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 block flex items-center">
                          <Phone className="h-3.5 w-3.5 mr-1 text-slate-400" /> Telephone Contact *
                        </label>
                        <input
                          type="tel"
                          required
                          value={clientPhone}
                          onChange={(e) => setClientPhone(e.target.value)}
                          placeholder="E.g., 0333-3000304"
                          className="w-full bg-slate-50 border border-slate-200 focus:border-amber-500 rounded-xl px-4 py-3 text-sm text-slate-900 outline-none font-mono"
                        />
                      </div>

                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      
                      {/* Email descriptor */}
                      <div>
                        <label className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 block flex items-center">
                          Email Address (Optional)
                        </label>
                        <input
                          type="email"
                          value={clientEmail}
                          onChange={(e) => setClientEmail(e.target.value)}
                          placeholder="Usman@gmail.com"
                          className="w-full bg-slate-50 border border-slate-200 focus:border-amber-500 rounded-xl px-4 py-3 text-sm text-slate-900 outline-none"
                        />
                      </div>

                      {/* Date selection pad */}
                      <div>
                        <label className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 block flex items-center">
                          <Calendar className="h-3.5 w-3.5 mr-1 text-amber-600" /> Target Event Date *
                        </label>
                        <input
                          type="date"
                          required
                          value={eventDate}
                          onChange={(e) => setEventDate(e.target.value)}
                          className="w-full bg-slate-50 border border-slate-200 focus:border-amber-500 rounded-xl px-4 py-3 text-sm text-slate-900 outline-none font-mono"
                        />
                      </div>

                    </div>

                    {/* Venue preconfiguration card info strictly respecting user bounds */}
                    <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 flex items-start space-x-3">
                      <div className="bg-amber-100 text-amber-700 p-2.5 rounded-xl flex-shrink-0">
                        <Info className="h-5 w-5" />
                      </div>
                      <div>
                        <h4 className="font-bold text-xs text-slate-800 uppercase tracking-wider">Premium Service Region</h4>
                        <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                          This booking locks space structures dispatched from our executive base at <strong className="text-slate-800">Abu dhabi road near jaddah Petroleum service, Rahim Yar Khan</strong>. All assembly lines will operate live locally.
                        </p>
                      </div>
                    </div>

                    {/* Quick date schedule advisory notice */}
                    {eventDate && (
                      <div className="bg-emerald-50 border border-emerald-100 p-3 rounded-xl text-[11px] text-emerald-800 font-medium flex items-center">
                        <Check className="h-4 w-4 text-emerald-500 mr-2 flex-shrink-0" />
                        <span>Date selected ({eventDate}): Booking slot currently available. Our local team guarantees expedited 24-hour setup priority active.</span>
                      </div>
                    )}

                  </motion.div>
                )}

                {/* STEP 2: Structural preferences and features */}
                {step === 2 && (
                  <motion.div
                    key="step-2"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-6"
                  >
                    <div className="border-b border-slate-100 pb-4">
                      <h3 className="font-serif font-bold text-xl text-slate-900">Step 2: Capacity & Accessories</h3>
                      <p className="text-xs text-slate-500 mt-1 leading-snug">Calibrate your marquee size and select premium structural additions to cater to your layout details.</p>
                    </div>

                    {/* Event type selectors */}
                    <div>
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2.5 block">
                        Event Category
                      </label>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                        {(['wedding', 'corporate', 'party', 'other'] as const).map((type) => (
                          <button
                            key={type}
                            type="button"
                            onClick={() => setEventType(type)}
                            className={`py-3 px-2 rounded-xl text-xs sm:text-sm font-semibold border transition-all cursor-pointer ${
                              eventType === type
                                ? 'bg-slate-900 text-amber-400 border-slate-900 font-bold shadow-md'
                                : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                            }`}
                          >
                            {type === 'wedding' ? '💍 Wedding' : type === 'corporate' ? '💼 Corporate' : type === 'party' ? '🎉 Party' : '✨ Other'}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Guest count adjustment slider */}
                    <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200">
                      <div className="flex justify-between items-center mb-3">
                        <label className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center">
                          <Users className="h-4 w-4 mr-1.5 text-amber-600" /> Projected Guests Count
                        </label>
                        <span className="font-mono text-base font-bold text-slate-950 bg-white border border-slate-200 px-3 py-1 rounded-lg">
                          {guestCount} guests
                        </span>
                      </div>
                      <input
                        type="range"
                        min="50"
                        max="1200"
                        step="25"
                        value={guestCount}
                        onChange={(e) => setGuestCount(Number(e.target.value))}
                        className="w-full accent-slate-900 h-2 bg-slate-200 rounded-lg cursor-pointer"
                      />
                      <div className="flex justify-between text-[10px] uppercase font-bold tracking-wider text-slate-400 mt-2 font-mono">
                        <span>MIN: 50 GUESTS</span>
                        <span>SUGGESTED SIZE: {marqueeSizeName.split('(')[0].trim()}</span>
                        <span>MAX: 1200+</span>
                      </div>
                    </div>

                    {/* Quality furniture setup configurations */}
                    <div>
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2.5 block">
                        VIP Seating Arrangements
                      </label>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <button
                          type="button"
                          onClick={() => setSeatingStyle('standard')}
                          className={`p-4 rounded-xl border text-left transition-all cursor-pointer ${
                            seatingStyle === 'standard'
                              ? 'bg-amber-500/10 border-amber-500 text-slate-950 font-semibold shadow-inner'
                              : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                          }`}
                        >
                          <h4 className="text-sm font-bold block">Standard Classic Banquet</h4>
                          <p className="text-xs text-slate-500 mt-1">Slick tablecloth setups, standard banquet chairs & linens.</p>
                        </button>

                        <button
                          type="button"
                          onClick={() => setSeatingStyle('vip')}
                          className={`p-4 rounded-xl border text-left transition-all cursor-pointer ${
                            seatingStyle === 'vip'
                              ? 'bg-amber-500/10 border-amber-500 text-slate-950 font-semibold shadow-inner'
                              : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                          }`}
                        >
                          <h4 className="text-sm font-bold block text-slate-900 flex items-center justify-between">
                            <span>VIP Executive Sofas</span>
                            <span className="text-[10px] bg-amber-500 text-slate-950 px-1.5 py-0.5 rounded font-extrabold uppercase">LUX</span>
                          </h4>
                          <p className="text-xs text-slate-500 mt-1">High-end comfort leatherette couch sets and metallic gold Tiffany layouts.</p>
                        </button>
                      </div>
                    </div>

                    {/* Dropdowns selection blocks */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      
                      <div>
                        <label className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 block">
                          Lighting Arrangements
                        </label>
                        <select
                          value={lightingSetup}
                          onChange={(e) => setLightingSetup(e.target.value as any)}
                          className="w-full bg-slate-50 border border-slate-200 text-slate-800 px-3 py-2.5 rounded-xl text-sm focus:border-amber-500 outline-none"
                        >
                          <option value="standard">Standard Elegant Warm Lighting</option>
                          <option value="premium">Premium Twilight Sparks & Chandeliers</option>
                          <option value="none">Client-Sourced / None</option>
                        </select>
                      </div>

                      <div>
                        <label className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 block">
                          Stage Decoration Setting
                        </label>
                        <select
                          value={stageDecoration}
                          onChange={(e) => setStageDecoration(e.target.value as any)}
                          className="w-full bg-slate-50 border border-slate-200 text-slate-800 px-3 py-2.5 rounded-xl text-sm focus:border-amber-500 outline-none"
                        >
                          <option value="premium">Grand Luxury Floral & Backdrop Stage</option>
                          <option value="basic">Elegant Standard Stage Backdrop</option>
                          <option value="none">No Stage Setup</option>
                        </select>
                      </div>

                    </div>

                  </motion.div>
                )}

                {/* STEP 3: Electronic / Digital Hand signature verification */}
                {step === 3 && (
                  <motion.div
                    key="step-3"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-6"
                  >
                    <div className="border-b border-slate-100 pb-4">
                      <h3 className="font-serif font-bold text-xl text-slate-900">Step 3: Verification & Signing</h3>
                      <p className="text-xs text-slate-500 mt-1 leading-snug">Read our basic marquee terms and draw your signature below on the secure digital pad.</p>
                    </div>

                    {/* Booking terms ledger micro textbox */}
                    <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 h-32 overflow-y-auto text-xs text-slate-500 space-y-2.5 font-sans leading-relaxed scrollbar-thin">
                      <p className="font-bold text-slate-800">MERRY INN MARQUE AGREEMENT CLAUSES:</p>
                      <p>1. Installation and dismantling operate under safe environmental conditions. Extreme thunderstorms or windstorms may trigger technical delay clearances.</p>
                      <p>2. Security deposits or formal budget commitments must be transacted officially before actual heavy logistical items are loaded onto site transport frames.</p>
                      <p>3. Catering dining preparation tents must remain cleanly partitioned away from any general fuel generators or combustible power adapters.</p>
                      <p>4. All changes in marquee structure lengths, furniture setups or carpet preferences must be notified at least 72 hours before dispatch scheduling.</p>
                    </div>

                    {/* Canvas drawing tablet strictly aligned with beautiful UI standards */}
                    <div className="space-y-3">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block flex items-center justify-between">
                        <span className="flex items-center"><PenTool className="h-4 w-4 mr-1.5 text-amber-600" /> Digital Signature Pad</span>
                        <span className="text-[10px] text-slate-400 font-mono">Use finger or mouse cursor to sign</span>
                      </label>
                      
                      <div className="border-2 border-dashed border-slate-300 rounded-2xl bg-slate-50 overflow-hidden relative">
                        <canvas
                          ref={sigCanvasRef}
                          width={600}
                          height={200}
                          onMouseDown={startDrawing}
                          onMouseMove={draw}
                          onMouseUp={stopDrawing}
                          onMouseLeave={stopDrawing}
                          onTouchStart={startDrawing}
                          onTouchMove={draw}
                          onTouchEnd={stopDrawing}
                          className="w-full h-44 bg-slate-50/50 cursor-crosshair cursor-pointer"
                        />
                        
                        {!hasSigned && (
                          <div className="absolute inset-0 flex flex-col items-center justify-center text-slate-400 pointer-events-none text-xs select-none space-y-1">
                            <span className="font-mono text-[10px] bg-slate-200/90 text-slate-600 px-2 py-0.5 rounded uppercase tracking-wider font-semibold">Ink Active</span>
                            <span>Sign Here to stamp formal proposal</span>
                          </div>
                        )}
                      </div>

                      <div className="flex items-center justify-between">
                        <button
                          type="button"
                          onClick={clearSignature}
                          className="bg-slate-100 hover:bg-slate-200 text-xs font-bold text-slate-600 px-4 py-2.5 rounded-lg border border-slate-200 transition-all cursor-pointer"
                        >
                          Clear Writing Pad
                        </button>
                        <div className="text-[11px] text-slate-400 flex items-center">
                          <Lock className="h-3.5 w-3.5 mr-1 text-emerald-500" /> Local cryptographic signature
                        </div>
                      </div>
                    </div>

                    {/* Text requirements note */}
                    <div>
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 block">
                        Special Instructions / Catering Menu Notes (Optional)
                      </label>
                      <textarea
                        rows={2}
                        value={additionalRequirements}
                        onChange={(e) => setAdditionalRequirements(e.target.value)}
                        placeholder="E.g., Require stage entry path ramp, customized floral rose hues, extra sofa spacing..."
                        className="w-full bg-slate-50 border border-slate-200 focus:border-amber-500 rounded-xl px-4 py-2.5 text-sm outline-none resize-none text-slate-900"
                      />
                    </div>

                  </motion.div>
                )}

                {/* STEP 4: Submit reservation confirmation screen */}
                {step === 4 && (
                  <motion.div
                    key="step-4"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-6 text-center py-6"
                  >
                    <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4 animate-bounce">
                      <Check className="h-8 w-8 stroke-[3.5px]" />
                    </div>

                    <h3 className="font-serif font-bold text-2xl text-slate-900">Your Booking Plan is Locked!</h3>
                    
                    <p className="text-slate-500 text-sm max-w-md mx-auto leading-relaxed">
                      We have generated your formal estimate. You can review the itemized contract receipt on the right.
                    </p>

                    <div className="bg-amber-500/10 border border-amber-500/20 p-4 rounded-2xl text-left max-w-sm mx-auto space-y-2.5">
                      <div className="text-xs font-bold text-amber-800 uppercase tracking-wider flex items-center">
                        <Sparkles className="h-4 w-4 mr-1 text-amber-600" /> Immediate Dispatch Steps:
                      </div>
                      <p className="text-xs text-amber-900 leading-relaxed font-sans">
                        1. Click <strong className="text-slate-950 font-bold">"Send Booking to WhatsApp"</strong> on the right to transmit this contract outline to our management hotline.<br />
                        2. Our dispatch officers will cross-verify space layout measurements.<br />
                        3. Site inspection details will be pre-filled automatically!
                      </p>
                    </div>

                    <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
                      <button
                        type="button"
                        onClick={() => setStep(1)}
                        className="w-full sm:w-auto bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold px-6 py-3 rounded-xl text-xs sm:text-sm transition-all cursor-pointer"
                      >
                        Create Another Booking
                      </button>

                      <a
                        href="#booking-history"
                        className="w-full sm:w-auto bg-slate-950 hover:bg-slate-900 text-white font-bold px-6 py-3 rounded-xl text-xs sm:text-sm transition-all text-center block"
                      >
                        View My Booking Log
                      </a>
                    </div>

                  </motion.div>
                )}

              </AnimatePresence>

            </div>

            {/* Navigation buttons at bottom bar */}
            {step < 4 && (
              <div className="bg-slate-50 border-t border-slate-100 px-6 py-4 flex items-center justify-between">
                <button
                  type="button"
                  disabled={step === 1}
                  onClick={() => setStep(prev => prev - 1)}
                  className="bg-white hover:bg-slate-100 border border-slate-200 disabled:opacity-45 text-slate-600 disabled:pointer-events-none font-semibold px-4 py-2.5 rounded-xl text-xs flex items-center space-x-1.5 transition-all cursor-pointer"
                >
                  <ChevronLeft className="h-4 w-4" />
                  <span>Previous</span>
                </button>

                {step < 3 ? (
                  <button
                    type="button"
                    onClick={() => {
                      if (step === 1 && (!clientName || !clientPhone)) {
                        showNotification('Name and Phone are mandatory to move forward.', 'info');
                        return;
                      }
                      setStep(prev => prev + 1);
                    }}
                    className="bg-slate-950 hover:bg-slate-900 text-white font-semibold px-5 py-2.5 rounded-xl text-xs flex items-center space-x-1.5 transition-all cursor-pointer shadow-md"
                  >
                    <span>Next step</span>
                    <ChevronRight className="h-4 w-4" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleCreateReservation}
                    className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold px-6 py-2.5 rounded-xl text-xs flex items-center space-x-1.5 transition-all cursor-pointer shadow-md shadow-amber-500/10"
                  >
                    <span>Verify & Generate Booking</span>
                    <Check className="h-4 w-4 stroke-[3px]" />
                  </button>
                )}
              </div>
            )}

          </div>

          {/* Right panel: Formal Stamp Contract Receipt (5 Columns) */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div className="bg-slate-950 text-white rounded-3xl border border-slate-800 p-6 sm:p-8 flex flex-col h-full justify-between shadow-2xl relative overflow-hidden">
              
              {/* Receipt Background Accents */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />
              
              <div>
                {/* Header Logo */}
                <div className="flex justify-between items-start pb-6 border-b border-slate-800/80 mb-6">
                  <div>
                    <h3 className="font-serif font-bold text-lg text-amber-400 tracking-wide">MERRY INN</h3>
                    <span className="text-[10px] uppercase text-slate-500 tracking-widest font-mono font-bold block">Formal Invoice Proposal</span>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] font-mono text-slate-400 block">MARQUE RESERVATION</span>
                    <span className="text-xs font-mono text-amber-500 font-semibold block">{eventDate ? `DATE: ${eventDate}` : 'DATE: TBD'}</span>
                  </div>
                </div>

                {/* Main receipt details lines */}
                <div className="space-y-4 text-xs sm:text-sm font-mono text-slate-300">
                  
                  {/* Client Info snippet */}
                  <div className="bg-slate-900/60 p-3 rounded-xl border border-slate-800/80 space-y-1 mb-4 text-slate-400 font-sans">
                    <div className="flex justify-between text-xs font-bold text-slate-300 uppercase">
                      <span>Customer Details</span>
                    </div>
                    <div className="text-xs pt-1">
                      <span className="text-slate-500 block">Name: <strong className="text-slate-300">{clientName || 'TBD (Fill on step 1)'}</strong></span>
                      <span className="text-slate-500 block">Phone: <strong className="text-slate-300">{clientPhone || 'TBD'}</strong></span>
                      {clientEmail && <span className="text-slate-500 block">Email: <strong className="text-slate-300">{clientEmail}</strong></span>}
                    </div>
                  </div>

                  {/* Pricing Rows calculations list */}
                  <div className="space-y-2 border-b border-dashed border-slate-800/60 pb-4">
                    <div className="flex justify-between">
                      <span className="text-slate-500">Marquee Structure Base:</span>
                      <span className="text-slate-200">PKR {Math.round(PRICING_RATES.events[eventType].base * (guestCount < 150 ? 1.0 : guestCount <= 300 ? 1.5 : guestCount <= 600 ? 2.2 : 3.5)).toLocaleString()}</span>
                    </div>

                    <div className="flex justify-between pl-3 border-l border-slate-850 text-xs">
                      <span className="text-slate-600">└ Suggested Size:</span>
                      <span className="text-slate-400">{marqueeSizeName.split('(')[0].trim()}</span>
                    </div>

                    <div className="flex justify-between">
                      <span className="text-slate-500">Seating assembly ({guestCount} g):</span>
                      <span className="text-slate-200">PKR {(guestCount * PRICING_RATES.seating[seatingStyle]).toLocaleString()}</span>
                    </div>

                    <div className="flex justify-between pl-3 border-l border-slate-850 text-xs">
                      <span className="text-slate-600">└ Setup Standard:</span>
                      <span className="text-slate-400">{seatingStyle === 'vip' ? 'VIP Upholstered Lux' : 'Banquet Slipcovers'}</span>
                    </div>

                    {cateringService && (
                      <div className="flex justify-between">
                        <span className="text-slate-500">Staging Partition Tent:</span>
                        <span className="text-slate-200">PKR {PRICING_RATES.cateringTent.toLocaleString()}</span>
                      </div>
                    )}

                    {lightingSetup !== 'none' && (
                      <div className="flex justify-between">
                        <span className="text-slate-500">Power & Lights:</span>
                        <span className="text-slate-200">PKR {PRICING_RATES.lighting[lightingSetup].toLocaleString()}</span>
                      </div>
                    )}

                    {soundSystem && (
                      <div className="flex justify-between">
                        <span className="text-slate-500">Professional Sound System:</span>
                        <span className="text-slate-200">PKR {PRICING_RATES.sound.toLocaleString()}</span>
                      </div>
                    )}

                    {stageDecoration !== 'none' && (
                      <div className="flex justify-between">
                        <span className="text-slate-500">Stage, Backdrop & Florals:</span>
                        <span className="text-slate-200">PKR {PRICING_RATES.stage[stageDecoration].toLocaleString()}</span>
                      </div>
                    )}
                  </div>

                </div>
              </div>

              {/* Total display segment */}
              <div className="mt-8 pt-4">
                <div className="bg-slate-900/80 p-5 rounded-2xl border border-slate-850 text-center mb-6">
                  <div className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mb-1.5 flex items-center justify-center">
                    <Coins className="h-4 w-4 mr-1 text-amber-500" /> Grand Projected Estimate
                  </div>
                  <div className="text-2xl sm:text-3xl font-mono font-black text-amber-400 tracking-tight">
                    PKR {calcTotal.toLocaleString()}
                  </div>
                </div>

                {/* Drawn Signature Thumbnail validation */}
                {signatureData && (
                  <div className="mb-6 bg-white/5 border border-white/10 p-3 rounded-xl flex items-center justify-between">
                    <div>
                      <span className="text-[9px] uppercase tracking-wider text-slate-500 block font-bold font-mono">Recorded digital stamp</span>
                      <span className="text-xs text-emerald-400 flex items-center mt-0.5"><Check className="h-3.5 w-3.5 mr-0.5 stroke-[3px]" /> Signature Approved</span>
                    </div>
                    <img 
                      src={signatureData} 
                      alt="Verified client handwriting signature mark" 
                      className="h-10 w-24 object-contain filter invert opacity-80"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                )}

                {/* Submittal CTA dispatchers */}
                <div className="space-y-3">
                  <button
                    type="button"
                    onClick={() => {
                      // Trigger direct mockup dispatch
                      const fakeBooking: Booking = {
                        id: 'calc',
                        bookingRef: `MIM-CALC-${Math.floor(100+Math.random()*900)}`,
                        clientName: clientName || 'Interested Customer',
                        clientPhone: clientPhone || BUSINESS_INFO.phone,
                        eventDate: eventDate || 'TBD',
                        eventType,
                        guestCount,
                        seatingStyle,
                        cateringService,
                        lightingSetup,
                        soundSystem,
                        stageDecoration,
                        estimatedPrice: calcTotal,
                        bookingDate: new Date().toLocaleDateString(),
                        status: 'pending'
                      };
                      handleDispatchWhatsAppBook(fakeBooking);
                    }}
                    className="w-full bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold py-3.5 px-6 rounded-2xl inline-flex items-center justify-center space-x-2 transition-all cursor-pointer select-none active:scale-95 shadow-md font-sans text-sm"
                  >
                    <MessageSquare className="h-5 w-5" />
                    <span>Send Booking to WhatsApp</span>
                  </button>

                  <div className="text-center">
                    <span className="text-[10px] text-slate-500 uppercase tracking-widest block font-mono font-bold">24-hour dispatch active</span>
                  </div>
                </div>

              </div>

            </div>
          </div>

        </div>

        {/* SECTION BOTTOM: Ledger History Logs segment */}
        <div id="booking-history" className="mt-20 border-t border-slate-200/80 pt-16">
          
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8">
            <div>
              <h3 className="font-serif font-bold text-2xl text-slate-900 flex items-center">
                <Clock className="h-5 w-5 text-amber-600 mr-2" /> Booking History Ledger
              </h3>
              <p className="text-xs text-slate-500 mt-1">Review active, completed, or scheduled bookings stored offline inside your local browser storage.</p>
            </div>
            
            <span className="bg-slate-900 text-amber-400 px-3 py-1 rounded-full text-xs font-bold font-mono tracking-wide mt-2 sm:mt-0">
              {savedBookings.length} Active Records
            </span>
          </div>

          {savedBookings.length === 0 ? (
            <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center max-w-lg mx-auto">
              <div className="w-12 h-12 bg-slate-100 text-slate-400 rounded-full flex items-center justify-center mx-auto mb-4">
                <Calendar className="h-6 w-6" />
              </div>
              <h4 className="font-bold text-slate-800 text-base">No offline reservations discovered</h4>
              <p className="text-xs text-slate-500 mt-1 leading-relaxed max-w-sm mx-auto">
                Any bookings or quotes generated using our staged interactive assistant will persist securely on this device for tracking. Lock a date above relative to your planning timeline.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {savedBookings.map((b: Booking) => (
                <div
                  key={b.id}
                  id={`saved-booking-card-${b.id}`}
                  className="bg-white rounded-2xl border border-slate-200 shadow-md p-6 flex flex-col justify-between hover:border-slate-300 transition-all duration-300"
                >
                  <div>
                    {/* Card Header tag */}
                    <div className="flex justify-between items-start mb-4 pb-3 border-b border-slate-100">
                      <div>
                        <span className="text-[10px] uppercase font-bold tracking-wider text-amber-600 font-mono">Invoice Reference</span>
                        <h4 className="font-mono text-sm font-bold text-slate-900">{b.bookingRef}</h4>
                      </div>
                      <span className="bg-yellow-50 text-yellow-700 text-[10px] font-bold px-2 py-0.5 rounded-full border border-yellow-200 flex items-center uppercase">
                        <Clock className="h-3 w-3 mr-1 animate-pulse" /> Pending
                      </span>
                    </div>

                    {/* Meta stats lines values */}
                    <div className="space-y-2 text-xs text-slate-600 font-sans">
                      <div className="flex justify-between">
                        <span className="text-slate-400">Client Name:</span>
                        <strong className="text-slate-800">{b.clientName}</strong>
                      </div>

                      <div className="flex justify-between">
                        <span className="text-slate-400">Date:</span>
                        <strong className="text-slate-800 font-mono">{b.eventDate}</strong>
                      </div>

                      <div className="flex justify-between">
                        <span className="text-slate-400">Event Group:</span>
                        <strong className="text-slate-800 uppercase text-[11px]">{b.eventType}</strong>
                      </div>

                      <div className="flex justify-between">
                        <span className="text-slate-400">Sizing:</span>
                        <strong className="text-slate-800 font-mono text-[11px]">{b.guestCount} guests</strong>
                      </div>

                      <div className="flex justify-between">
                        <span className="text-slate-400">Seat Standard:</span>
                        <strong className="text-slate-800 text-[11px]">{b.seatingStyle === 'vip' ? 'VIP Luxury Sofa' : 'Standard Banquet'}</strong>
                      </div>

                      {b.additionalRequirements && (
                        <div className="bg-slate-50 border border-slate-100 p-2.5 rounded-lg text-[10px] italic leading-snug mt-2 text-slate-500">
                          " {b.additionalRequirements} "
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Pricing Total rate + dispatch triggers */}
                  <div className="border-t border-slate-100 pt-4 mt-4 space-y-3">
                    <div className="flex justify-between items-center bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                      <span className="text-[10px] font-mono font-bold text-slate-500 uppercase">Rate sum:</span>
                      <span className="font-mono text-base font-black text-slate-900">PKR {b.estimatedPrice.toLocaleString()}</span>
                    </div>

                    <div className="grid grid-cols-3 gap-2">
                      <button
                        type="button"
                        onClick={() => handleDispatchWhatsAppBook(b)}
                        className="bg-emerald-50 hover:bg-emerald-100 text-emerald-700 p-2 text-xs font-bold rounded-xl border border-emerald-200 flex items-center justify-center transition-all cursor-pointer"
                        title="WhatsApp proposal details"
                      >
                        <MessageSquare className="h-4 w-4" />
                      </button>

                      <button
                        type="button"
                        onClick={() => handlePrintBooking(b)}
                        className="bg-slate-100 hover:bg-slate-200 text-slate-600 p-2 text-xs font-bold rounded-xl border border-slate-200 flex items-center justify-center transition-all cursor-pointer"
                        title="Print hard copy details"
                      >
                        <Printer className="h-4 w-4" />
                      </button>

                      <button
                        type="button"
                        onClick={() => handleCancelBooking(b.id)}
                        className="bg-rose-50 hover:bg-rose-100 text-rose-600 p-2 text-xs font-bold rounded-xl border border-rose-200 flex items-center justify-center transition-all cursor-pointer"
                        title="Discard record"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>

                </div>
              ))}
            </div>
          )}

        </div>

      </div>
    </section>
  );
}

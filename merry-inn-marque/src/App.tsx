/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import QuotationBuilder from './components/QuotationBuilder';
import BookingForm from './components/BookingForm';
import WhyChooseUs from './components/WhyChooseUs';
import AboutUs from './components/AboutUs';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 overflow-x-hidden antialiased">
      {/* Navigation */}
      <Navbar />

      {/* Main Content Sections */}
      <main>
        {/* Home Hero Section */}
        <Hero />

        {/* Services & Categories */}
        <Services />

        {/* Live Interactive Budget Estimator & WhatsApp Generator */}
        <QuotationBuilder />

        {/* Live Interactive Date Reservation Booking Form */}
        <BookingForm />

        {/* Why Choose Us & Security Assurances Grid */}
        <WhyChooseUs />

        {/* About Company & Stats counter */}
        <AboutUs />

        {/* Client Reviews & Quotation stories Slider */}
        <Testimonials />

        {/* Contact info, Map coordinates, and Callback Scheduler form */}
        <Contact />
      </main>

      {/* Footer Navigation & social links */}
      <Footer />
    </div>
  );
}

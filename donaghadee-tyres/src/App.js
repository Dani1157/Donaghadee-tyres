import React, { lazy, Suspense } from "react";
import "./App.css";
import { Toaster } from "./components/ui/sonner";

// Lazy load components that aren't needed immediately
const Header = lazy(() => import('./components/Header'));
const Hero = lazy(() => import('./components/Hero'));
const WhyChooseUs = lazy(() => import('./components/WhyChooseUs'));
const Services = lazy(() => import('./components/Services'));
const Testimonials = lazy(() => import('./components/Testimonials'));
const QuoteAndBooking = lazy(() => import('./components/QuoteAndBooking'));
const Contact = lazy(() => import('./components/Contact'));
const Footer = lazy(() => import('./components/Footer'));
const SocialButtons = lazy(() => import('./components/WhatsAppButton'));

// Simple loading component
const LoadingSpinner = () => (
  <div className="fixed inset-0 bg-white z-50 flex items-center justify-center">
    <div className="text-center">
      <div className="w-16 h-16 border-4 border-cyan-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
      <p className="text-slate-600">Loading Donaghadee Tyres...</p>
    </div>
  </div>
);

function App() {
  return (
    <div className="App">
      <Suspense fallback={<LoadingSpinner />}>
        <Header />
        <main>
          <Hero />
          <WhyChooseUs />
          <Services />
          <Testimonials />
          <QuoteAndBooking />
          <Contact />
        </main>
        <Footer />
        <SocialButtons />
        <Toaster position="top-center" richColors />
      </Suspense>
    </div>
  );
}

export default App;
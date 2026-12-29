import React from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import WhyChooseUs from "./components/WhyChooseUs";
import ScheduleSection from "./components/ScheduleSection";
import PaymentPolicy from "./components/PaymentPolicy";
import CancellationPolicy from "./components/CancellationPolicy";
import ServiceAreas from "./components/ServiceAreas";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-ivory text-charcoal">
      <Header />
      <main className="flex-1">
        <Hero />
        <About />
        <Services />
        <WhyChooseUs />
        <ScheduleSection />
        <PaymentPolicy />
        <CancellationPolicy />
        <ServiceAreas />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Home, Calendar, MapPin, Sparkles } from "lucide-react";

const highlights = [
  { icon: Home, label: "Residential & Office" },
  { icon: Calendar, label: "Flexible Schedules" },
  { icon: MapPin, label: "Perth & Suburbs" },
];

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen w-full flex items-center overflow-hidden bg-forest-dark pt-20 pb-12"
    >
      {/* Full-bleed background photo */}
      <motion.div
        initial={{ scale: 1.12 }}
        animate={{ scale: 1.05 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="absolute inset-0 z-0"
      >
        <img
          src="https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=2200&q=85"
          alt="Spotless bright kitchen and dining space cleaned by Fresh Start Cleaning Perth"
          className="w-full h-full object-cover object-center"
        />
        {/* Clean left-to-right gradient so text stays sharp over the photo */}
        <div className="absolute inset-0 bg-gradient-to-r from-forest-dark/90 via-forest-dark/65 to-forest-dark/25" />
        <div className="absolute inset-0 bg-gradient-to-t from-forest-dark/60 via-transparent to-forest-dark/30" />
      </motion.div>

      <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="max-w-2xl space-y-6"
        >
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white/15 backdrop-blur-md border border-sage-light/40 text-xs font-semibold text-sage-light">
            <Sparkles className="w-3.5 h-3.5" />
            Beechboro &amp; Perth, WA
          </span>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-[1.06] tracking-tight">
            A Fresh Start Begins With a Clean Space.
          </h1>

          <p className="text-base sm:text-lg text-white/90 leading-relaxed max-w-xl">
            Professional home and office cleaning in Perth. Creating calm,
            clean spaces with reliable cleaning services tailored to your needs.
          </p>

          <div className="flex flex-wrap items-center gap-3.5 pt-1">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-sage-soft text-forest text-sm font-bold hover:bg-white transition-colors shadow-lg"
            >
              Request a Free Quote
              <ArrowRight className="w-4 h-4" />
            </a>

            <a
              href="#services"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white/15 backdrop-blur-md text-white border border-white/35 text-sm font-semibold hover:bg-white/25 transition-colors"
            >
              Explore Our Services
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-5 border-t border-white/20">
            {highlights.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className="flex items-center gap-2.5 text-xs font-semibold text-white whitespace-nowrap"
                >
                  <span className="w-8 h-8 rounded-lg bg-white/15 backdrop-blur-sm border border-white/25 flex items-center justify-center text-sage-light shrink-0">
                    <Icon className="w-4 h-4" />
                  </span>
                  <span>{item.label}</span>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
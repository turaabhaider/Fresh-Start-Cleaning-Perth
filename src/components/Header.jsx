import React, { useState, useEffect } from "react";
import { Sparkles, Menu, X, ArrowUpRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const links = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Why Choose Us", href: "#why-choose-us" },
  { label: "Payment & Policies", href: "#policies" },
  { label: "Contact", href: "#contact" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-ivory/95 backdrop-blur-lg shadow-md py-3 border-b border-sage-light"
          : "bg-transparent py-5 border-b border-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
        <a href="#home" className="flex items-center gap-3 shrink-0">
          <div
            className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors duration-300 ${
              scrolled
                ? "bg-sage-soft border border-sage/40 text-forest"
                : "bg-white/15 backdrop-blur-sm border border-white/30 text-white"
            }`}
          >
            <Sparkles className="w-5 h-5" />
          </div>
          <div className="leading-tight">
            <span
              className={`block font-heading text-sm sm:text-base font-bold tracking-tight transition-colors duration-300 ${
                scrolled ? "text-forest" : "text-white"
              }`}
            >
              Fresh Start Cleaning Perth
            </span>
            <span
              className={`block text-[10px] uppercase tracking-[0.2em] font-semibold transition-colors duration-300 ${
                scrolled ? "text-sage" : "text-sage-light"
              }`}
            >
              Beechboro, WA
            </span>
          </div>
        </a>

        <nav className="hidden lg:flex items-center gap-6" aria-label="Main navigation">
          {links.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`text-sm font-medium transition-colors duration-300 ${
                scrolled
                  ? "text-charcoal hover:text-forest"
                  : "text-white/90 hover:text-sage-light"
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:flex items-center shrink-0">
          <a
            href="#contact"
            className={`inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 shadow-sm ${
              scrolled
                ? "bg-forest text-white hover:bg-forest-light"
                : "bg-sage-soft text-forest hover:bg-white"
            }`}
          >
            Request a Free Quote
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          className={`lg:hidden p-2.5 rounded-xl transition-colors duration-300 ${
            scrolled
              ? "bg-sage-soft text-forest hover:bg-sage-light"
              : "bg-white/15 text-white hover:bg-white/25"
          }`}
          aria-label="Toggle navigation menu"
          aria-expanded={open}
        >
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden overflow-hidden bg-ivory border-t border-sage-light shadow-lg"
          >
            <div className="px-4 py-5 space-y-1.5">
              {links.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="block px-4 py-2.5 rounded-xl text-sm font-medium text-charcoal hover:bg-sage-soft hover:text-forest"
                >
                  {item.label}
                </a>
              ))}
              <div className="pt-3">
                <a
                  href="#contact"
                  onClick={() => setOpen(false)}
                  className="block w-full text-center px-5 py-3 rounded-full bg-forest text-white text-sm font-semibold"
                >
                  Request a Free Quote
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
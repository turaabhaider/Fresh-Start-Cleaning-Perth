import React from "react";
import { motion } from "framer-motion";
import { Check } from "lucide-react";

const points = [
  "Attention to detail across kitchens, bathrooms, living areas, and workspaces",
  "Flexible cleaning arrangements suited to your household or office",
  "A clean and comfortable environment you can relax in",
  "A friendly, professional customer experience",
];

export default function About() {
  return (
    <section id="about" className="py-20 lg:py-28 bg-ivory">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="relative"
        >
          <div className="rounded-3xl overflow-hidden shadow-lg aspect-[4/3] border border-beige">
            <img
              src="https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=1200&q=85"
              alt="Fresh, tidy kitchen interior in Perth"
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </div>
          <div className="hidden sm:block absolute -z-10 -bottom-5 -right-5 w-48 h-48 rounded-3xl bg-sage-soft" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="space-y-5"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-sage">
            About Us
          </p>
          <h2 className="text-3xl sm:text-5xl font-bold text-forest leading-tight">
            A Cleaner Space. A Fresher Start.
          </h2>
          <p className="text-charcoal/85 leading-relaxed">
            Fresh Start Cleaning Perth provides residential and office cleaning
            services in Beechboro and surrounding Perth suburbs, helping
            customers maintain clean, comfortable, and welcoming spaces.
          </p>
          <ul className="space-y-3 pt-1">
            {points.map((pt) => (
              <li
                key={pt}
                className="flex items-start gap-3 text-sm font-medium text-charcoal"
              >
                <span className="w-5 h-5 rounded-full bg-sage-soft text-forest flex items-center justify-center shrink-0 mt-0.5">
                  <Check className="w-3.5 h-3.5" />
                </span>
                <span>{pt}</span>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}
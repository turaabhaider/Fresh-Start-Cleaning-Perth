import React from "react";
import { motion } from "framer-motion";
import {
  Building2,
  CalendarRange,
  MapPin,
  FileCheck2,
  HeartHandshake,
  MessageSquare,
} from "lucide-react";

const reasons = [
  {
    title: "Residential and office cleaning options",
    icon: Building2,
  },
  {
    title: "Weekly, fortnightly, and once-off availability",
    icon: CalendarRange,
  },
  {
    title: "Service across Beechboro and surrounding Perth suburbs",
    icon: MapPin,
  },
  {
    title: "Clear booking and payment expectations",
    icon: FileCheck2,
  },
  {
    title: "Customer-focused cleaning approach",
    icon: HeartHandshake,
  },
  {
    title: "Easy communication and quote requests",
    icon: MessageSquare,
  },
];

export default function WhyChooseUs() {
  return (
    <section id="why-choose-us" className="py-20 lg:py-24 bg-sage-light/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-forest-light">
            Why Choose Us
          </p>
          <h2 className="text-3xl sm:text-5xl font-bold text-forest">
            Why Choose Fresh Start Cleaning Perth?
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {reasons.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="p-6 rounded-2xl bg-ivory border border-sage/30 shadow-sm flex items-center gap-4"
              >
                <div className="w-11 h-11 rounded-xl bg-sage-soft text-forest flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-sm sm:text-base font-bold text-forest leading-snug">
                  {item.title}
                </h3>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
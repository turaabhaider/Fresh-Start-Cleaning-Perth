import React from "react";
import { motion } from "framer-motion";
import { Home, Building, CalendarCheck, Sparkles, ArrowRight } from "lucide-react";

const services = [
  {
    title: "Residential Cleaning",
    description:
      "Professional home cleaning to help keep living spaces fresh, tidy, and comfortable.",
    icon: Home,
    image:
      "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1000&q=80",
  },
  {
    title: "Office Cleaning",
    description:
      "Cleaning services for office environments, helping maintain clean and welcoming workspaces.",
    icon: Building,
    image:
      "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1000&q=80",
  },
  {
    title: "Weekly Cleaning",
    description:
      "Regular weekly cleaning for customers who prefer consistent home or office maintenance.",
    icon: CalendarCheck,
    image:
      "https://images.unsplash.com/photo-1556912172-45b7abe8b7e1?auto=format&fit=crop&w=1000&q=80",
  },
  {
    title: "Fortnightly & Once-Off Cleaning",
    description:
      "Flexible fortnightly appointments and one-time cleaning options based on customer needs.",
    icon: Sparkles,
    image:
      "https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?auto=format&fit=crop&w=1000&q=80",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-20 lg:py-28 bg-beige/65">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14 space-y-2">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-sage">
            Cleaning Services
          </p>
          <h2 className="text-3xl sm:text-5xl font-bold text-forest">
            Tailored for Homes &amp; Offices
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, idx) => {
            const Icon = service.icon;
            return (
              <motion.article
                key={service.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="group rounded-3xl overflow-hidden bg-ivory border border-sage-light shadow-sm hover:shadow-lg transition-all flex flex-col"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute top-3.5 left-3.5 w-10 h-10 rounded-xl bg-ivory/95 text-forest flex items-center justify-center shadow-sm">
                    <Icon className="w-5 h-5" />
                  </div>
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                  <div>
                    <h3 className="text-lg font-bold text-forest mb-2">
                      {service.title}
                    </h3>
                    <p className="text-sm text-charcoal/80 leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-forest hover:text-forest-light"
                  >
                    Request a Quote
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
import React from "react";
import { MapPin } from "lucide-react";

export default function ServiceAreas() {
  return (
    <section className="py-20 lg:py-24 bg-beige/65">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-6 space-y-5">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-sage">
            Service Areas
          </p>
          <h2 className="text-3xl sm:text-5xl font-bold text-forest">
            Proudly Serving Perth
          </h2>
          <p className="text-charcoal/85 leading-relaxed">
            Based in Beechboro, Fresh Start Cleaning Perth provides residential
            and office cleaning across Beechboro and surrounding Perth suburbs.
          </p>
          <div className="grid sm:grid-cols-2 gap-3.5 pt-1">
            <div className="p-4 rounded-2xl bg-ivory border border-sage-light flex items-center gap-3">
              <MapPin className="w-4 h-4 text-forest shrink-0" />
              <span className="text-sm font-semibold text-forest">Beechboro</span>
            </div>
            <div className="p-4 rounded-2xl bg-ivory border border-sage-light flex items-center gap-3">
              <MapPin className="w-4 h-4 text-forest shrink-0" />
              <span className="text-sm font-semibold text-forest">
                Surrounding Perth suburbs
              </span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="rounded-3xl overflow-hidden shadow-md border border-sage-light aspect-[16/10]">
            <img
              src="https://images.unsplash.com/photo-1523482580672-f109ba8cb9be?auto=format&fit=crop&w=1200&q=80"
              alt="Perth, Western Australia skyline and riverfront"
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
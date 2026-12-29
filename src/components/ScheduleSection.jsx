import React from "react";
import { Calendar, Repeat, Sparkles, ArrowRight } from "lucide-react";

const schedules = [
  {
    title: "Weekly Cleaning",
    description: "For customers who prefer regular cleaning appointments.",
    icon: Repeat,
  },
  {
    title: "Fortnightly Cleaning",
    description: "A convenient option for ongoing cleaning maintenance.",
    icon: Calendar,
  },
  {
    title: "Once-Off Cleaning",
    description: "For customers who need an individual cleaning appointment.",
    icon: Sparkles,
  },
];

export default function ScheduleSection() {
  return (
    <section className="py-20 lg:py-24 bg-ivory">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-sage">
            Cleaning Schedule
          </p>
          <h2 className="text-3xl sm:text-5xl font-bold text-forest">
            Cleaning That Fits Your Schedule.
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {schedules.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="p-8 rounded-3xl bg-sage-soft/75 border border-sage-light flex flex-col justify-between gap-6"
              >
                <div className="space-y-3">
                  <div className="w-12 h-12 rounded-2xl bg-ivory text-forest flex items-center justify-center shadow-sm">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-2xl font-bold text-forest">{item.title}</h3>
                  <p className="text-sm text-charcoal/80 leading-relaxed">
                    {item.description}
                  </p>
                </div>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-forest hover:text-forest-light"
                >
                  Ask About Availability.
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
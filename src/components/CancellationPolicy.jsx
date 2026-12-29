import React from "react";
import { Clock } from "lucide-react";

const terms = [
  {
    label: "More than 24 hours' notice",
    detail: "No cancellation fee.",
  },
  {
    label: "24 hours' notice",
    detail: "50% of the scheduled service fee may be charged.",
  },
  {
    label: "Same-day cancellations or no-shows",
    detail: "Up to 100% of the scheduled service fee may be charged.",
  },
  {
    label: "Replacement booking",
    detail:
      "If the appointment time is filled by another booking, the cancellation fee may be waived at the business's discretion.",
  },
  {
    label: "Emergencies",
    detail:
      "Genuine emergencies, illness, and unforeseen circumstances are considered on a case-by-case basis.",
  },
];

export default function CancellationPolicy() {
  return (
    <section className="py-20 lg:py-24 bg-ivory">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-slatewash/70 border border-sage-light p-8 sm:p-12 space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-sage-soft text-forest flex items-center justify-center">
              <Clock className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-sage">
                Cancellation Policy
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-forest">
                Our Cancellation Policy
              </h2>
            </div>
          </div>

          <div className="divide-y divide-sage/25 border-y border-sage/25">
            {terms.map((t) => (
              <div
                key={t.label}
                className="py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1.5 text-sm"
              >
                <span className="font-bold text-forest">{t.label}</span>
                <span className="text-charcoal/85 sm:text-right">{t.detail}</span>
              </div>
            ))}
          </div>

          <p className="text-sm text-charcoal/80 italic">
            Appointment times are reserved specifically for each client. Thank you
            for understanding and respecting our cancellation policy.
          </p>
        </div>
      </div>
    </section>
  );
}
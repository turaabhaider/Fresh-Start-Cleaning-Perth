import React from "react";

export default function PaymentPolicy() {
  return (
    <section id="policies" className="py-20 lg:py-24 bg-beige/65">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-ivory border border-sage-light p-8 sm:p-12 shadow-sm space-y-8">
          <div className="space-y-3 max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-sage">
              Payment Policy
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-forest">
              Our Payment Terms
            </h2>
            <p className="text-charcoal/85 leading-relaxed">
              For residential cleaning services that require an invoice, a 50%
              deposit is required before the scheduled service. The remaining
              balance is due on the day the clean is completed.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-5">
            <div className="p-6 rounded-2xl bg-sage-soft border border-sage/30 space-y-1.5">
              <span className="text-xs font-bold uppercase tracking-widest text-forest-light">
                Step 1
              </span>
              <p className="text-base font-bold text-forest">
                50% deposit before the cleaning appointment.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-sage-soft border border-sage/30 space-y-1.5">
              <span className="text-xs font-bold uppercase tracking-widest text-forest-light">
                Step 2
              </span>
              <p className="text-base font-bold text-forest">
                Remaining 50% due on the day the cleaning is completed.
              </p>
            </div>
          </div>

          <p className="text-xs text-charcoal/75">
            Note: This deposit requirement applies specifically to residential
            bookings that require an invoice, not necessarily every booking.
          </p>
        </div>
      </div>
    </section>
  );
}
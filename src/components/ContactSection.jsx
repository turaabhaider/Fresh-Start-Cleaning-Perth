import React, { useState } from "react";
import { Phone, Mail, MapPin, ExternalLink, Send, AlertCircle } from "lucide-react";

const initialForm = {
  fullName: "",
  email: "",
  phone: "",
  cleaningType: "Residential",
  schedule: "Weekly",
  suburb: "",
  details: "",
};

export default function ContactSection() {
  const [form, setForm] = useState(initialForm);
  const [error, setError] = useState("");
  const [draftOpened, setDraftOpened] = useState(false);

  const onChange = (e) => {
    setError("");
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const onSubmit = (e) => {
    e.preventDefault();
    if (!form.fullName.trim() || !form.email.trim() || !form.phone.trim() || !form.suburb.trim()) {
      setError("Please fill in your name, email, phone number, and suburb.");
      return;
    }

    const subject = encodeURIComponent(
      `Quote Request: ${form.cleaningType} (${form.schedule}) — ${form.suburb}`
    );
    const body = encodeURIComponent(
      `Full Name: ${form.fullName}\nEmail: ${form.email}\nPhone: ${form.phone}\nCleaning Type: ${form.cleaningType}\nPreferred Schedule: ${form.schedule}\nSuburb: ${form.suburb}\n\nAdditional Details:\n${form.details}`
    );

    window.location.href = `mailto:freshstartcleaning.perth@hotmail.com?subject=${subject}&body=${body}`;
    setDraftOpened(true);
  };

  return (
    <section id="contact" className="py-20 lg:py-28 bg-sage-soft">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14 space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-forest-light">
            Contact &amp; Quote Request
          </p>
          <h2 className="text-3xl sm:text-5xl font-bold text-forest">
            Ready for a Fresh Start?
          </h2>
          <p className="text-charcoal/85">
            Get in touch today to discuss your cleaning needs and request a quote.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-4">
            <div className="p-6 rounded-3xl bg-ivory border border-sage-light space-y-4">
              <h3 className="text-xl font-bold text-forest">
                Fresh Start Cleaning Perth
              </h3>

              <a
                href="tel:+61435722394"
                className="flex items-center gap-3 text-sm font-medium text-charcoal hover:text-forest"
              >
                <Phone className="w-4 h-4 text-forest-light shrink-0" />
                <span>61 435 722 394</span>
              </a>

              <a
                href="mailto:freshstartcleaning.perth@hotmail.com"
                className="flex items-center gap-3 text-sm font-medium text-charcoal hover:text-forest break-all"
              >
                <Mail className="w-4 h-4 text-forest-light shrink-0" />
                <span>freshstartcleaning.perth@hotmail.com</span>
              </a>

              <div className="flex items-start gap-3 text-sm text-charcoal/85">
                <MapPin className="w-4 h-4 text-forest-light shrink-0 mt-0.5" />
                <span>
                  Beechboro and surrounding suburbs, Perth, WA, Australia.
                </span>
              </div>

              <a
                href="https://www.facebook.com/p/Fresh-Start-Cleaning-Perth-61569091283069/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-forest hover:underline pt-1"
              >
                <span>Facebook Page</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 bg-ivory rounded-3xl p-7 sm:p-10 border border-sage-light shadow-sm">
            <form onSubmit={onSubmit} noValidate className="space-y-5">
              {error && (
                <div
                  role="alert"
                  className="flex items-center gap-2 p-3.5 rounded-xl bg-red-50 border border-red-200 text-sm text-red-800"
                >
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="fullName" className="block text-sm font-semibold text-forest mb-1.5">
                    Full Name *
                  </label>
                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    required
                    value={form.fullName}
                    onChange={onChange}
                    className="w-full px-4 py-3 rounded-xl bg-white border border-sage/35 text-sm focus:outline-none focus:ring-2 focus:ring-sage"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-forest mb-1.5">
                    Email Address *
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={onChange}
                    className="w-full px-4 py-3 rounded-xl bg-white border border-sage/35 text-sm focus:outline-none focus:ring-2 focus:ring-sage"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="phone" className="block text-sm font-semibold text-forest mb-1.5">
                    Phone Number *
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    required
                    value={form.phone}
                    onChange={onChange}
                    className="w-full px-4 py-3 rounded-xl bg-white border border-sage/35 text-sm focus:outline-none focus:ring-2 focus:ring-sage"
                  />
                </div>
                <div>
                  <label htmlFor="suburb" className="block text-sm font-semibold text-forest mb-1.5">
                    Suburb *
                  </label>
                  <input
                    id="suburb"
                    name="suburb"
                    type="text"
                    required
                    placeholder="e.g., Beechboro"
                    value={form.suburb}
                    onChange={onChange}
                    className="w-full px-4 py-3 rounded-xl bg-white border border-sage/35 text-sm focus:outline-none focus:ring-2 focus:ring-sage"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="cleaningType" className="block text-sm font-semibold text-forest mb-1.5">
                    Cleaning Type *
                  </label>
                  <select
                    id="cleaningType"
                    name="cleaningType"
                    value={form.cleaningType}
                    onChange={onChange}
                    className="w-full px-4 py-3 rounded-xl bg-white border border-sage/35 text-sm focus:outline-none focus:ring-2 focus:ring-sage"
                  >
                    <option value="Residential">Residential</option>
                    <option value="Office">Office</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="schedule" className="block text-sm font-semibold text-forest mb-1.5">
                    Preferred Schedule *
                  </label>
                  <select
                    id="schedule"
                    name="schedule"
                    value={form.schedule}
                    onChange={onChange}
                    className="w-full px-4 py-3 rounded-xl bg-white border border-sage/35 text-sm focus:outline-none focus:ring-2 focus:ring-sage"
                  >
                    <option value="Weekly">Weekly</option>
                    <option value="Fortnightly">Fortnightly</option>
                    <option value="Once-Off">Once-Off</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="details" className="block text-sm font-semibold text-forest mb-1.5">
                  Additional Details
                </label>
                <textarea
                  id="details"
                  name="details"
                  rows={4}
                  value={form.details}
                  onChange={onChange}
                  className="w-full px-4 py-3 rounded-xl bg-white border border-sage/35 text-sm focus:outline-none focus:ring-2 focus:ring-sage resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-forest text-white font-semibold text-sm hover:bg-forest-light transition-colors shadow-sm"
              >
                <Send className="w-4 h-4" />
                Send Quote Request
              </button>

              {draftOpened && (
                <p className="text-xs text-forest bg-sage-soft border border-sage/40 rounded-xl p-3.5 text-center">
                  Your email client should open with a pre-filled quote draft.
                  No backend submission endpoint is connected yet, so please
                  send the email or call 61 435 722 394 directly.
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
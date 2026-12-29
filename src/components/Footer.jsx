import React from "react";
import { Sparkles, ExternalLink } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-forest-dark text-white pt-14 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 pb-10 border-b border-white/15">
          <div className="space-y-3">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-sage-soft text-forest flex items-center justify-center">
                <Sparkles className="w-4 h-4" />
              </div>
              <span className="font-heading text-base font-bold">
                Fresh Start Cleaning Perth
              </span>
            </div>
            <p className="text-sm text-white/75 leading-relaxed">
              Residential and office cleaning serving Beechboro and surrounding
              Perth suburbs, Western Australia.
            </p>
          </div>

          <div>
            <h4 className="font-heading text-base font-semibold mb-3">
              Quick Navigation
            </h4>
            <ul className="space-y-2 text-sm text-white/75">
              <li><a href="#home" className="hover:text-white">Home</a></li>
              <li><a href="#about" className="hover:text-white">About</a></li>
              <li><a href="#services" className="hover:text-white">Services</a></li>
              <li><a href="#why-choose-us" className="hover:text-white">Why Choose Us</a></li>
              <li><a href="#policies" className="hover:text-white">Payment &amp; Policies</a></li>
              <li><a href="#contact" className="hover:text-white">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-heading text-base font-semibold mb-3">
              Contact
            </h4>
            <ul className="space-y-2 text-sm text-white/75">
              <li>
                <a href="tel:+61435722394" className="hover:text-white">
                  61 435 722 394
                </a>
              </li>
              <li>
                <a
                  href="mailto:freshstartcleaning.perth@hotmail.com"
                  className="hover:text-white break-all"
                >
                  freshstartcleaning.perth@hotmail.com
                </a>
              </li>
              <li>Beechboro &amp; Perth, WA</li>
            </ul>
          </div>

          <div>
            <h4 className="font-heading text-base font-semibold mb-3">
              Follow Us
            </h4>
            <a
              href="https://www.facebook.com/p/Fresh-Start-Cleaning-Perth-61569091283069/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 text-xs font-semibold text-white"
            >
              <span>Facebook</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-white/65">
          <span>© 2026 Fresh Start Cleaning Perth. All rights reserved.</span>
          <span>Prototype by Dixio for Fresh Start Cleaning Perth</span>
        </div>
      </div>
    </footer>
  );
}
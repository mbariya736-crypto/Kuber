import React from 'react';
import { Mail, Phone } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#082B59] text-white border-t border-blue-900/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 lg:pr-20 2xl:pr-8 py-4 sm:py-5 pb-16 sm:pb-5">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto_1fr] items-center gap-3.5 lg:gap-6">
          {/* Left: Email & Phone */}
          <div className="flex flex-wrap sm:flex-nowrap items-center justify-center lg:justify-self-start lg:justify-start gap-x-5 gap-y-2 text-xs sm:text-[13px] text-slate-300">
            <a
              href="mailto:kuberaistechnologies@gmail.com"
              className="inline-flex items-center gap-2 hover:text-white transition-colors duration-150 whitespace-nowrap"
            >
              <Mail className="w-4 h-4 text-[#00B9E8] shrink-0" />
              <span>kuberaistechnologies@gmail.com</span>
            </a>

            <a
              href="tel:+917490923790"
              className="inline-flex items-center gap-2 hover:text-white transition-colors duration-150 whitespace-nowrap tabular-nums"
            >
              <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>+91 7490923790</span>
            </a>
          </div>

          {/* Center: Powered By */}
          <div className="flex justify-center lg:justify-self-center">
            <a
              href="https://tejaskpaisoftware.com"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.14em] text-slate-400 hover:text-white transition-colors duration-150 whitespace-nowrap"
            >
              <span className="font-medium">POWERED BY</span>
              <img
                src="/images/tejaskp-logo.webp"
                alt="TEJASKP AI SOFTWARE"
                className="w-4 h-4 rounded-[3px] object-cover opacity-85 group-hover:opacity-100 transition-opacity duration-150 shrink-0"
              />
              <span className="font-semibold text-slate-300 group-hover:text-white transition-colors duration-150">
                TEJASKP AI SOFTWARE
              </span>
            </a>
          </div>

          {/* Right: Copyright */}
          <div className="text-center lg:text-right lg:justify-self-end text-xs sm:text-[13px] text-slate-400 whitespace-nowrap">
            &copy; Kuber AIS Technologies
          </div>
        </div>
      </div>
    </footer>
  );
}

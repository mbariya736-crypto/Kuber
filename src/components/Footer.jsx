import React from 'react';
import { Mail, Phone } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="relative bg-[#082B59] text-white border-t border-white/10 overflow-hidden">
      {/* Subtle top gradient hairline highlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-400/50 to-transparent"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pr-4 sm:pr-20 2xl:pr-8 py-6 sm:py-7 pb-20 sm:pb-7">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto_1fr] items-center gap-5 lg:gap-6">
          {/* Left: Email & Phone with modern icon badges */}
          <div className="flex flex-wrap items-center justify-center lg:justify-self-start lg:justify-start gap-3 sm:gap-5">
            <a
              href="mailto:kuberaistechnologies@gmail.com"
              className="group inline-flex items-center gap-2.5 text-xs sm:text-[13px] font-medium text-slate-200/90 hover:text-white transition-colors duration-200"
            >
              <span className="w-7 h-7 rounded-lg bg-white/[0.06] border border-white/10 group-hover:border-cyan-400/40 group-hover:bg-white/10 flex items-center justify-center shrink-0 transition-all duration-200">
                <Mail className="w-3.5 h-3.5 text-[#00B9E8] transition-transform duration-200 group-hover:scale-105" />
              </span>
              <span className="tracking-wide">kuberaistechnologies@gmail.com</span>
            </a>

            <span aria-hidden="true" className="hidden sm:block h-4 w-px bg-white/15" />

            <a
              href="tel:+917490923790"
              className="group inline-flex items-center gap-2.5 text-xs sm:text-[13px] font-medium text-slate-200/90 hover:text-white transition-colors duration-200"
            >
              <span className="w-7 h-7 rounded-lg bg-white/[0.06] border border-white/10 group-hover:border-emerald-400/40 group-hover:bg-white/10 flex items-center justify-center shrink-0 transition-all duration-200">
                <Phone className="w-3.5 h-3.5 text-emerald-400 transition-transform duration-200 group-hover:scale-105" />
              </span>
              <span className="tracking-wide tabular-nums">+91 7490923790</span>
            </a>
          </div>

          {/* Center: Powered By Credit Link */}
          <div className="flex justify-center lg:justify-self-center">
            <a
              href="https://tejaskpaisoftware.com"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 hover:bg-white/[0.08] hover:border-cyan-400/35 hover:-translate-y-0.5 transition-all duration-200"
            >
              <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-slate-400 group-hover:text-slate-300 transition-colors">
                POWERED BY
              </span>
              <img
                src="/images/tejaskp-logo.webp"
                alt="TEJASKP AI SOFTWARE"
                className="w-4 h-4 rounded-[4px] object-cover ring-1 ring-white/15 opacity-90 group-hover:opacity-100 transition-opacity duration-200 shrink-0"
              />
              <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-200 group-hover:text-white transition-colors whitespace-nowrap">
                TEJASKP AI SOFTWARE
              </span>
            </a>
          </div>

          {/* Right: Copyright */}
          <div className="text-center lg:text-right lg:justify-self-end text-xs font-medium tracking-wide text-slate-400">
            &copy; Kuber AIS Technologies
          </div>
        </div>
      </div>
    </footer>
  );
}

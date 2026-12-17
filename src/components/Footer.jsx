import React from 'react';
import { Mail, Phone } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#082B59] text-white border-t border-blue-900/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 lg:pr-20 2xl:pr-8 py-8 sm:py-10 lg:py-11 pb-20 sm:pb-10 lg:pb-11">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto_1fr] items-center gap-5 lg:gap-8">
          {/* Left: Email & Phone */}
          <div className="flex flex-wrap sm:flex-nowrap items-center justify-center lg:justify-self-start lg:justify-start gap-x-6 sm:gap-x-7 gap-y-2.5 text-sm sm:text-[15px] text-slate-300">
            <a
              href="mailto:kuberaistechnologies@gmail.com"
              className="inline-flex items-center gap-2.5 hover:text-white transition-colors duration-150 whitespace-nowrap"
            >
              <Mail className="w-[18px] h-[18px] text-[#00B9E8] shrink-0" />
              <span>kuberaistechnologies@gmail.com</span>
            </a>

            <a
              href="tel:+917490923790"
              className="inline-flex items-center gap-2.5 hover:text-white transition-colors duration-150 whitespace-nowrap tabular-nums"
            >
              <Phone className="w-[18px] h-[18px] text-emerald-400 shrink-0" />
              <span>+91 7490923790</span>
            </a>
          </div>

          {/* Center: Powered By */}
          <div className="flex justify-center lg:justify-self-center">
            <a
              href="https://tejaskpaisoftware.com"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2.5 text-xs uppercase tracking-[0.14em] text-slate-400 hover:text-white transition-colors duration-150 whitespace-nowrap"
            >
              <span className="font-medium">POWERED BY</span>
              <img
                src="/images/tejaskp-logo.webp"
                alt="TEJASKP AI SOFTWARE"
                className="w-5 h-5 rounded-[3px] object-cover opacity-85 group-hover:opacity-100 transition-opacity duration-150 shrink-0"
              />
              <span className="font-semibold text-slate-300 group-hover:text-white transition-colors duration-150">
                TEJASKP AI SOFTWARE
              </span>
            </a>
          </div>

          {/* Right: Copyright */}
          <div className="text-center lg:text-right lg:justify-self-end text-xs sm:text-sm text-slate-400 whitespace-nowrap">
            &copy; Kuber AIS Technologies
          </div>
        </div>
      </div>
    </footer>
  );
}

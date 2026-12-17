import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { PhoneCall } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

export default function FloatingSideActions() {
  const location = useLocation();
  const shouldReduceMotion = useReducedMotion();

  const handleContactClick = (e) => {
    if (location.pathname === '/') {
      const el = document.getElementById('contact');
      if (el) {
        e.preventDefault();
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const buttonMotion = shouldReduceMotion
    ? {}
    : {
        whileHover: { scale: 1.05, y: -2 },
        whileTap: { scale: 0.95 },
        transition: { duration: 0.18, ease: 'easeOut' }
      };

  return (
    <aside
      aria-label="Quick Connect Options"
      className="fixed right-3 sm:right-5 bottom-4 sm:bottom-5 z-40 flex flex-col items-center gap-2.5 p-1.5 rounded-full bg-[#082B59]/15 backdrop-blur-md border border-white/30 shadow-[0_10px_30px_rgba(8,43,89,0.18)] pointer-events-auto select-none"
    >
      {/* 1. WHATSAPP ACTION BUTTON */}
      <motion.a
        href="https://wa.me/917490923790?text=Hello%20Kuber%20AIS%20Technologies%2C%20I%20would%20like%20to%20discuss%20a%20project."
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Direct WhatsApp Chat"
        title="Chat on WhatsApp"
        {...buttonMotion}
        className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-gradient-to-tr from-emerald-600 via-emerald-500 to-teal-400 text-white flex items-center justify-center shadow-md shadow-emerald-600/25 hover:shadow-lg hover:shadow-emerald-500/35 ring-1 ring-white/40 transition-shadow duration-200 group cursor-pointer"
      >
        <svg
          className="w-6 h-6 sm:w-[26px] sm:h-[26px] relative z-10 transition-transform duration-200 group-hover:scale-105"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path
            d="M12 2.25a9.75 9.75 0 0 0-8.4 14.7L2.25 21.75l4.94-1.3A9.75 9.75 0 1 0 12 2.25z"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M9.6 8.35c-.2-.45-.41-.46-.6-.47h-.51c-.18 0-.47.07-.72.34-.25.27-.94.92-.94 2.24s.96 2.6 1.1 2.78c.13.18 1.86 2.98 4.6 4.06 2.27.9 2.73.72 3.22.68.49-.05 1.59-.65 1.81-1.28.23-.63.23-1.17.16-1.28-.07-.11-.25-.18-.52-.31-.27-.14-1.59-.78-1.84-.87-.25-.09-.43-.14-.6.13-.18.27-.69.87-.85 1.05-.16.18-.31.2-.58.07-.27-.14-1.13-.42-2.16-1.33-.8-.71-1.34-1.59-1.49-1.86-.16-.27-.02-.41.12-.55.12-.12.27-.31.4-.47.14-.16.18-.27.27-.45.09-.18.05-.34-.02-.47-.07-.14-.59-1.47-.83-2z"
            fill="currentColor"
          />
        </svg>
      </motion.a>

      {/* 2. DIRECT CONTACT / CALL ACTION BUTTON */}
      <Link
        to="/contact"
        onClick={handleContactClick}
        aria-label="Direct Contact and Inquiry"
        title="Contact Us"
      >
        <motion.div
          {...buttonMotion}
          className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-gradient-to-tr from-[#082B59] via-[#0866E8] to-[#00B9E8] text-white flex items-center justify-center shadow-md shadow-blue-600/25 hover:shadow-lg hover:shadow-blue-500/35 ring-1 ring-white/40 transition-shadow duration-200 group cursor-pointer"
        >
          <PhoneCall className="w-5 h-5 relative z-10 transition-transform duration-200 group-hover:scale-105" />
        </motion.div>
      </Link>
    </aside>
  );
}

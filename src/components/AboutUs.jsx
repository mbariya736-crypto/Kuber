import React from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';

export default function AboutUs() {
  const shouldReduceMotion = useReducedMotion();

  const services = [
    {
      title: 'AI SERVICES',
      desc: 'Smart assistants, autonomous agents and automation that save time and grow your business.',
      path: '/services/ai-services'
    },
    {
      title: 'CYBER SECURITY SERVICES',
      desc: 'Testing and hardening of your applications and APIs so attackers find nothing easy to exploit.',
      path: '/services/cyber-security'
    },
    {
      title: 'AI FILM SERVICES',
      desc: 'AI-powered films, reels, ads, brand videos and animation, from script to final edit.',
      path: '/services/ai-films'
    }
  ];

  return (
    <section id="about" className="py-10 sm:py-14 lg:py-16 bg-[#081020] text-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left items-stretch">
          {services.map((item, idx) => (
            <Link
              key={idx}
              to={item.path}
              className="group block outline-none"
            >
              <motion.div
                initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.4,
                  delay: shouldReduceMotion ? 0 : idx * 0.08,
                  ease: [0.16, 1, 0.3, 1]
                }}
                className="h-full rounded-2xl bg-[#0D182E] border border-slate-800/90 hover:border-sky-500/50 p-6 sm:p-8 transition-all duration-300 shadow-lg hover:shadow-sky-950/30 flex flex-col justify-between"
              >
                <div>
                  <h3 className="text-xs sm:text-sm font-bold tracking-wider text-sky-400 uppercase mb-3 group-hover:text-sky-300 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-sm sm:text-base text-slate-300 font-normal leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

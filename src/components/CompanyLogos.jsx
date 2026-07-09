import React from 'react';
import { motion } from 'framer-motion';

export function CompanyLogos() {
  const logos = [
    {
      name: 'Slack',
      svg: (
        <svg viewBox="0 0 120 30" fill="currentColor" className="w-[110px] h-8 block"><path d="M9.8 17.2a2.3 2.3 0 1 1-2.3-2.3h2.3v2.3zm1.2 0a2.3 2.3 0 0 1 2.3-2.3h5.7a2.3 2.3 0 1 1 0 4.6h-5.7a2.3 2.3 0 0 1-2.3-2.3z" />
          <path d="M14.6 9.8a2.3 2.3 0 1 1 2.3-2.3v2.3h-2.3zm0 1.2a2.3 2.3 0 0 1 2.3 2.3v5.7a2.3 2.3 0 1 1-4.6 0v-5.7a2.3 2.3 0 0 1 2.3-2.3z" />
          <path d="M22 14.6a2.3 2.3 0 1 1 2.3 2.3H22v-2.3zm-1.2 0a2.3 2.3 0 0 1-2.3 2.3h-5.7a2.3 2.3 0 1 1 0-4.6h5.7a2.3 2.3 0 0 1 2.3 2.3z" />
          <path d="M17.2 22a2.3 2.3 0 1 1-2.3 2.3V22h2.3zm0-1.2a2.3 2.3 0 0 1-2.3-2.3v-5.7a2.3 2.3 0 1 1 4.6 0v5.7a2.3 2.3 0 0 1-2.3 2.3z" /><text x="36" y="21" fontFamily="var(--font-heading)" fontWeight="900" fontSize="16" letterSpacing="-0.5px">slack</text>
        </svg>
      )
    },
    {
      name: 'Framer',
      svg: (
        <svg viewBox="0 0 120 30" fill="currentColor" className="w-[110px] h-8 block"><path d="M6 2h14v7H13l7 7H6l7-7H6V2z" /><text x="36" y="21" fontFamily="var(--font-heading)" fontWeight="800" fontSize="16" letterSpacing="-0.5px">framer</text>
        </svg>
      )
    },
    {
      name: 'Unsplash',
      svg: (
        <svg viewBox="0 0 120 30" fill="currentColor" className="w-[110px] h-8 block"><path d="M9 3h8v5H9V3zm8 8h6v10H3V11h6v5h8v-5z" /><text x="36" y="21" fontFamily="var(--font-heading)" fontWeight="800" fontSize="15" letterSpacing="-0.5px">unsplash</text>
        </svg>
      )
    },
    {
      name: 'InVision',
      svg: (
        <svg viewBox="0 0 120 30" fill="currentColor" className="w-[110px] h-8 block"><path d="M14 2C7.38 2 2 7.38 2 14s5.38 12 12 12 12-5.38 12-12S20.62 2 14 2zm0 21.6c-5.3 0-9.6-4.3-9.6-9.6s4.3-9.6 9.6-9.6 9.6 4.3 9.6 9.6-4.3 9.6-9.6 9.6z" opacity="0.2" />
          <path d="M12 9h4v10h-4z" /><text x="36" y="21" fontFamily="var(--font-heading)" fontWeight="800" fontSize="16" letterSpacing="-0.5px">invision</text>
        </svg>
      )
    },
    {
      name: 'Aircall',
      svg: (
        <svg viewBox="0 0 120 30" fill="currentColor" className="w-[110px] h-8 block"><circle cx="14" cy="14" r="9" opacity="0.2" />
          <path d="M14 9a5 5 0 0 0-5 5h2a3 3 0 0 1 3-3V9z" />
          <path d="M14 6a8 8 0 0 0-8 8h2a6 6 0 0 1 6-6V6z" /><text x="36" y="21" fontFamily="var(--font-heading)" fontWeight="800" fontSize="16" letterSpacing="-0.5px">aircall</text>
        </svg>
      )
    }
  ];

  return (
    <section className="py-16 border-b border-gray-100 dark:border-zinc-850 bg-lightBg dark:bg-darkBg transition-colors duration-300">
      <div className="container mx-auto px-6 flex flex-col items-center gap-6 text-center">
        <div className="flex flex-col gap-2 max-w-[650px] mx-auto">
          <h2 className="font-heading text-lg sm:text-xl font-extrabold text-darkBg dark:text-lightBg">
            Trusted by 100+ Global top company connect with us
          </h2>
          <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-500 max-w-[500px] mx-auto">
            Bootstrapped to participate in health-awareness campaigns, further aligning their values.
          </p>
        </div>
        
        <motion.div 
          className="flex items-center justify-center flex-wrap gap-8 lg:gap-16 w-full mt-4"
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          {logos.map((logo) => (
            <div 
              key={logo.name} 
              className="flex items-center justify-center text-gray-400 dark:text-gray-500 opacity-60 hover:opacity-100 hover:text-darkBg dark:hover:text-lightBg hover:scale-105 transition-all duration-300 cursor-pointer"
            >
              {logo.svg}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
export default CompanyLogos;

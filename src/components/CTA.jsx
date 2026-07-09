import React from 'react';
import { motion } from 'framer-motion';
import { FiArrowRight } from 'react-icons/fi';

// Custom SVG 3D bumpy sphere component
function BumpySphere({ size = 200, className = '' }) {
  return (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 220 220" 
      fill="none" 
      className={`select-none pointer-events-none drop-shadow-2xl ${className}`}
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <radialGradient id="sphereGrad" cx="30%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#D8B4FE" />
          <stop offset="35%" stopColor="#A855F7" />
          <stop offset="70%" stopColor="#6B21A8" />
          <stop offset="100%" stopColor="#3B0764" />
        </radialGradient>
        <radialGradient id="bumpGrad" cx="35%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.9" />
          <stop offset="45%" stopColor="#D8B4FE" />
          <stop offset="80%" stopColor="#8B5CF6" />
          <stop offset="100%" stopColor="#581C87" />
        </radialGradient>
      </defs><circle cx="110" cy="110" r="85" fill="url(#sphereGrad)" /><circle cx="85" cy="50" r="14" fill="url(#bumpGrad)" />
      <circle cx="110" cy="45" r="15" fill="url(#bumpGrad)" />
      <circle cx="135" cy="50" r="14" fill="url(#bumpGrad)" />
      
      <circle cx="65" cy="75" r="15" fill="url(#bumpGrad)" />
      <circle cx="90" cy="72" r="17" fill="url(#bumpGrad)" />
      <circle cx="115" cy="72" r="17" fill="url(#bumpGrad)" />
      <circle cx="140" cy="75" r="15" fill="url(#bumpGrad)" />
      
      <circle cx="55" cy="110" r="16" fill="url(#bumpGrad)" />
      <circle cx="82" cy="106" r="19" fill="url(#bumpGrad)" />
      <circle cx="110" cy="102" r="20" fill="url(#bumpGrad)" />
      <circle cx="138" cy="106" r="19" fill="url(#bumpGrad)" />
      <circle cx="165" cy="110" r="16" fill="url(#bumpGrad)" />
      
      <circle cx="65" cy="145" r="15" fill="url(#bumpGrad)" />
      <circle cx="90" cy="142" r="17" fill="url(#bumpGrad)" />
      <circle cx="115" cy="142" r="17" fill="url(#bumpGrad)" />
      <circle cx="140" cy="145" r="15" fill="url(#bumpGrad)" />
      
      <circle cx="85" cy="170" r="14" fill="url(#bumpGrad)" />
      <circle cx="110" cy="175" r="15" fill="url(#bumpGrad)" />
      <circle cx="135" cy="170" r="14" fill="url(#bumpGrad)" />
    </svg>
  );
}

export function CTA() {
  return (
    <section className="py-16 bg-lightBg dark:bg-darkBg transition-colors duration-300">
      <div className="container mx-auto px-6">
        
        <motion.div 
          className="relative w-full bg-gradient-to-r from-[#6A5AE0] via-[#7C3AED] to-[#8B5CF6] rounded-[40px] px-8 py-16 md:py-20 flex flex-col items-center justify-center text-center gap-10 overflow-hidden shadow-custom-lg"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        ><BumpySphere size={200} className="absolute -top-12 right-1/2 translate-x-1/2 opacity-35 md:opacity-85 pointer-events-none md:scale-125" /><BumpySphere size={110} className="absolute -bottom-8 -left-8 opacity-45 pointer-events-none md:opacity-85" /><div className="absolute top-[20%] w-72 h-72 bg-white/10 rounded-full blur-[80px] pointer-events-none"></div><div className="relative z-10 flex flex-col items-center gap-3 max-w-[700px] mt-12 md:mt-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-black text-white leading-[1.25] tracking-tight">
              Bring your customer services the next level of excellence.
            </h2>
          </div><div className="relative z-10 w-full sm:w-auto">
            <motion.button 
              onClick={() => alert('Initiating voice call consultation...')}
              className="inline-flex items-center justify-center gap-3 bg-white text-primary px-8 py-4 rounded-full font-heading text-sm font-extrabold shadow-custom-md hover:bg-lightBg hover:scale-103 active:scale-97 transition-all w-full sm:w-auto text-primary-hover"
            >
              <span>Make a call now</span>
              <FiArrowRight size={16} />
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
export default CTA;

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiCheck, FiMapPin, FiStar, FiArrowRight } from 'react-icons/fi';
import nguyenImg from '../assets/doctor_nguyen.webp';

export function MedicalFeatures() {
  const [activePin, setActivePin] = useState(1);

  const checklistItems = [
    { title: 'Personalized Health Assessments', desc: 'Custom diagnostic analyses.' },
    { title: 'Integration with Pharmacy Services', desc: 'Prescription sync with pharmacies.' },
    { title: 'Emergency Contact Feature', desc: 'One-tap emergency call triggers.' },
    { title: 'Patient Education Resources', desc: 'Curated files on disease prevention.' },
    { title: '10-year health checkup history', desc: 'Safe historical data archives.' },
    { title: 'Health Tracking', desc: 'Vital stats tracking dashboards.' }
  ];

  return (
    <section className="py-24 bg-white dark:bg-darkBg-secondary transition-colors duration-300">
      <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center"><motion.div 
          className="relative w-full h-[450px] bg-[#E2E8F0] border border-gray-150 rounded-[32px] overflow-hidden shadow-custom-md transition-colors duration-300 dark:bg-zinc-900 dark:border-zinc-800"
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        ><div className="absolute top-[25%] left-0 w-full h-8 bg-white dark:bg-zinc-800/40 -rotate-[12deg] pointer-events-none"></div>
          <div className="absolute top-0 left-[35%] w-8 h-full bg-white dark:bg-zinc-800/40 rotate-[15deg] pointer-events-none"></div>
          <div className="absolute bottom-[20%] left-0 w-full h-6 bg-white dark:bg-zinc-800/40 rotate-[8deg] pointer-events-none"></div>
          <div className="absolute top-0 left-[70%] w-6 h-full bg-white dark:bg-zinc-800/40 -rotate-[25deg] pointer-events-none"></div><button 
            onClick={() => setActivePin(1)}
            className={`absolute flex items-center justify-center transition-all duration-300 ${
              activePin === 1 ? 'text-primary scale-125' : 'text-teal hover:text-primary hover:scale-110'
            } top-[20%] left-[45%]`}
            aria-label="Doctor Pin 1"
          >
            <FiMapPin size={26} className="fill-current" />
            <span className="absolute w-8 h-8 border-2 border-current rounded-full animate-ping opacity-20 pointer-events-none"></span>
          </button>

          <button 
            onClick={() => setActivePin(2)}
            className={`absolute flex items-center justify-center transition-all duration-300 ${
              activePin === 2 ? 'text-primary scale-125' : 'text-teal hover:text-primary hover:scale-110'
            } top-[55%] left-[20%]`}
            aria-label="Doctor Pin 2"
          >
            <FiMapPin size={26} className="fill-current" />
            <span className="absolute w-8 h-8 border-2 border-current rounded-full animate-ping opacity-20 pointer-events-none"></span>
          </button>

          <button 
            onClick={() => setActivePin(3)}
            className={`absolute flex items-center justify-center transition-all duration-300 ${
              activePin === 3 ? 'text-primary scale-125' : 'text-teal hover:text-primary hover:scale-110'
            } bottom-[30%] left-[75%]`}
            aria-label="Doctor Pin 3"
          >
            <FiMapPin size={26} className="fill-current" />
            <span className="absolute w-8 h-8 border-2 border-current rounded-full animate-ping opacity-20 pointer-events-none"></span>
          </button><div className="absolute bottom-5 left-5 right-5 bg-white/95 dark:bg-[#1C1A22]/95 backdrop-blur-md border border-white/20 dark:border-zinc-800/50 rounded-2xl p-4.5 shadow-custom-lg flex flex-col gap-3.5 z-10 transition-colors duration-300 text-left">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-teal bg-teal-light flex-shrink-0 dark:bg-teal-darkLight">
                <img src={nguyenImg} alt="Dr. Sarah Nguyen" className="w-full h-full object-cover" loading="lazy" width="48" height="48" />
              </div>
              <div className="flex flex-col">
                <span className="text-[9px] font-bold text-teal uppercase tracking-widest">Closest Specialist</span>
                <h4 className="font-heading text-sm font-extrabold text-darkBg dark:text-lightBg">Dr. Sarah Nguyen</h4>
                <span className="text-[11px] text-gray-400 font-bold mt-0.5">Gynaecologist • 1.2 miles</span>
              </div>
            </div>
            
            <div className="flex items-center justify-between border-t border-gray-100 dark:border-zinc-800 pt-3">
              <div className="flex items-center gap-1.5 text-amber-400 text-xs font-semibold">
                <FiStar size={13} className="fill-current" />
                <span className="text-gray-500 dark:text-gray-300">4.8 (980 reviews)</span>
              </div>
              <button 
                onClick={() => alert('Opening appointment scheduler for Dr. Sarah Nguyen...')}
                className="px-4 py-2 bg-primary text-white hover:bg-primary-hover font-heading text-[11px] font-bold rounded-lg transition-all shadow-sm shadow-primary/20 active:scale-95"
                aria-label="Book Appointment"
              >
                Book Appointment
              </button>
            </div>
          </div>
        </motion.div><motion.div 
          className="flex flex-col items-start text-left"
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span className="font-heading text-xs font-bold tracking-widest text-primary uppercase mb-2">
            Features
          </span>
          <h2 className="text-3xl sm:text-4xl font-heading font-extrabold tracking-tight text-darkBg dark:text-lightBg leading-tight mb-4">
            Additional Medical Features
          </h2>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 mb-8">
            We program clinical transformation, care, welfare, and mental health services into all aspects of life.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-5 w-full mb-10">
            {checklistItems.map((item, idx) => (
              <div key={idx} className="flex gap-3 items-start group">
                <div className="flex items-center justify-center w-7 h-7 rounded-full bg-primary/10 text-primary flex-shrink-0 transition-all duration-300 group-hover:scale-105 group-hover:bg-primary group-hover:text-white dark:bg-primary/20">
                  <FiCheck size={14} className="stroke-[3]" />
                </div>
                <div className="flex flex-col">
                  <h3 className="font-heading text-[0.95rem] font-bold text-darkBg dark:text-lightBg">{item.title}</h3>
                </div>
              </div>
            ))}
          </div>

          <button 
            onClick={() => alert('Initiating voice call consultation...')}
            className="inline-flex items-center gap-3.5 px-6 py-3.5 font-heading text-sm font-extrabold rounded-full bg-primary text-white hover:bg-primary-hover shadow-custom-lg transition-all duration-350 hover:-translate-y-0.5 active:translate-y-0"
            aria-label="Make a Call"
          >
            <span>Make a Call</span>
            <div className="w-7 h-7 rounded-full bg-white text-primary flex items-center justify-center">
              <FiArrowRight className="w-3.5 h-3.5" />
            </div>
          </button>
        </motion.div>

      </div>
    </section>
  );
}
export default MedicalFeatures;

import React from 'react';
import { motion } from 'framer-motion';
import { 
  FiSmartphone, FiMessageSquare, FiCalendar, FiFileText, FiGlobe, FiArrowRight,
  FiChevronRight, FiTrendingUp, FiPaperclip
} from 'react-icons/fi';

export function Benefits() {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' }
    },
  };

  return (
    <section id="services" className="py-24 bg-lightBg dark:bg-darkBg transition-colors duration-300 relative"><div className="absolute top-[30%] left-[-10%] w-[400px] h-[400px] bg-primary/5 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-[20%] right-[-10%] w-[350px] h-[350px] bg-teal/5 rounded-full blur-[80px] pointer-events-none"></div>

      <div className="container mx-auto px-6 flex flex-col gap-16"><div className="text-center max-w-[600px] mx-auto flex flex-col items-center gap-3">
          <span className="font-heading text-xs font-bold tracking-widest text-primary uppercase">
            Features
          </span>
          <h2 className="text-3xl sm:text-4xl font-heading font-extrabold tracking-tight text-darkBg dark:text-lightBg leading-tight">
            Discover Our Benefits & Features
          </h2>
        </div><motion.div 
          className="flex flex-col gap-8 w-full"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        ><div className="grid grid-cols-1 lg:grid-cols-2 gap-8 w-full"><motion.div 
              className="group bg-white dark:bg-darkBg-secondary border border-gray-150 dark:border-zinc-800 rounded-3xl p-6 pb-0 flex flex-col justify-between min-h-[420px] shadow-custom-sm hover:shadow-custom-hover hover:border-primary dark:hover:border-primary transition-all duration-300 hover:-translate-y-1.5"
              variants={cardVariants}
            >
              <div className="mb-6">
                <div className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-primary/10 text-primary mb-4 dark:bg-primary/20">
                  <FiSmartphone size={22} />
                </div>
                <h3 className="text-[1.3rem] font-heading font-extrabold text-darkBg dark:text-lightBg mb-2 group-hover:text-primary transition-colors duration-300">
                  Mobile Health Apps: Tools for patients to track symptoms, medications
                </h3>
                <p className="text-xs sm:text-sm text-gray-505 dark:text-gray-400 leading-relaxed">
                  Track your symptom history, medications, and treatments in one place.
                </p>
              </div><div className="w-[85%] mx-auto bg-gray-50 dark:bg-[#1A1820] border border-gray-200 dark:border-zinc-850 border-b-0 rounded-t-[32px] h-[200px] p-4 flex flex-col gap-3 shadow-[0_-8px_30px_rgba(0,0,0,0.03)] transition-colors duration-300 relative overflow-hidden"><div className="absolute top-1.5 left-1/2 -translate-x-1/2 w-16 h-3 bg-gray-300 dark:bg-zinc-800 rounded-full"></div><div className="flex items-center justify-between mt-2">
                  <div className="flex flex-col text-left">
                    <span className="text-[9px] text-gray-400 font-bold uppercase tracking-wider">Welcome Back</span>
                    <h4 className="text-xs font-black text-darkBg dark:text-lightBg">Hi, Madhu</h4>
                  </div>
                  <div className="w-7 h-7 rounded-full bg-gray-200 overflow-hidden border border-primary/20">
                    <img src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=100&q=80" alt="Madhu avatar" className="w-full h-full object-cover" loading="lazy" width="28" height="28" />
                  </div>
                </div><div className="bg-white dark:bg-darkBg-secondary border border-gray-150 dark:border-zinc-800 rounded-xl p-3 shadow-custom-sm text-left flex flex-col gap-2">
                  <div className="flex items-center justify-between">
                    <span className="px-2 py-0.5 text-[8px] font-extrabold text-teal bg-teal/10 rounded-full uppercase tracking-wider">
                      Today schedule
                    </span>
                    <span className="text-[8px] font-bold text-gray-400">3. October 2023</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex flex-col">
                      <span className="text-[10px] text-gray-400">Cardiologist</span>
                      <span className="text-xs font-extrabold text-darkBg dark:text-lightBg">Dr. Sarah Nguyen</span>
                    </div>
                    <button className="w-6 h-6 rounded-full bg-primary/10 text-primary flex items-center justify-center" aria-label="View Dr. Sarah Nguyen's profile">
                      <FiChevronRight size={12} />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div><motion.div 
              className="group bg-white dark:bg-darkBg-secondary border border-gray-150 dark:border-zinc-800 rounded-3xl p-6 pb-0 flex flex-col justify-between min-h-[420px] shadow-custom-sm hover:shadow-custom-hover hover:border-primary dark:hover:border-primary transition-all duration-300 hover:-translate-y-1.5"
              variants={cardVariants}
            >
              <div className="mb-6">
                <div className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-teal/10 text-teal mb-4 dark:bg-teal/20">
                  <FiMessageSquare size={22} />
                </div>
                <h3 className="text-[1.3rem] font-heading font-extrabold text-darkBg dark:text-lightBg mb-2 group-hover:text-primary transition-colors duration-300">
                  Secure Messaging Systems: HIPAA-compliant platforms
                </h3>
                <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
                  HIPAA-compliant platforms that allow patients to easily check-in with their doctor.
                </p>
              </div><div className="w-[85%] mx-auto bg-gray-50 dark:bg-[#1A1820] border border-gray-200 dark:border-zinc-855 border-b-0 rounded-t-[32px] h-[200px] p-4 flex flex-col gap-3 shadow-[0_-8px_30px_rgba(0,0,0,0.03)] transition-colors duration-300 relative overflow-hidden"><div className="absolute top-1.5 left-1/2 -translate-x-1/2 w-16 h-3 bg-gray-300 dark:bg-zinc-800 rounded-full"></div><div className="flex items-center gap-2 border-b border-gray-100 dark:border-zinc-850 pb-2 mt-2">
                  <div className="w-7 h-7 rounded-full bg-teal-light text-teal flex items-center justify-center overflow-hidden">
                    <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=100&q=80" alt="Dr. Thomas" className="w-full h-full object-cover" loading="lazy" width="28" height="28" />
                  </div>
                  <div className="flex flex-col text-left">
                    <h4 className="text-xs font-black text-darkBg dark:text-lightBg leading-none">Dr. Thomas</h4>
                    <span className="text-[8px] text-teal font-extrabold uppercase mt-0.5 tracking-wider">Online</span>
                  </div>
                </div><div className="flex flex-col gap-2.5 text-[9px] text-left">
                  <div className="bg-white dark:bg-darkBg-secondary border border-gray-100 dark:border-zinc-800 text-gray-700 dark:text-gray-300 p-2.5 rounded-2xl rounded-tl-none max-w-[85%] self-start shadow-sm">
                    Is there anything I can help you with?
                  </div>
                  <div className="bg-primary text-white p-2.5 rounded-2xl rounded-tr-none max-w-[85%] self-end shadow-sm">
                    Yes, Doctor, I feel feverish today.
                  </div>
                </div>
              </div>
            </motion.div>

          </div><div className="w-full">
            <motion.div 
              className="group bg-white dark:bg-darkBg-secondary border border-gray-150 dark:border-zinc-800 rounded-3xl p-6 md:p-8 flex flex-col lg:flex-row justify-between items-center gap-8 shadow-custom-sm hover:shadow-custom-hover hover:border-primary dark:hover:border-primary transition-all duration-300 hover:-translate-y-1.5"
              variants={cardVariants}
            ><div className="flex flex-col items-start text-left lg:max-w-[45%]">
                <div className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-blue-100 text-blue-600 mb-4 dark:bg-blue-900/30 dark:text-blue-400">
                  <FiCalendar size={22} />
                </div>
                <h3 className="text-[1.4rem] sm:text-2xl font-heading font-extrabold text-darkBg dark:text-lightBg mb-3 group-hover:text-primary transition-colors duration-300">
                  Personal Health Dashboard & Appointment Booking System
                </h3>
                <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 leading-relaxed mb-4">
                  Track history, medications, and treatments in one place. Easily schedule, reschedule, or cancel appointments.
                </p>
                <div className="flex flex-wrap gap-2.5">
                  <span className="px-3 py-1 bg-gray-100 dark:bg-zinc-800 text-gray-600 dark:text-gray-300 rounded-full text-[11px] font-bold">
                    Real-time scheduling
                  </span>
                  <span className="px-3 py-1 bg-gray-100 dark:bg-zinc-800 text-gray-600 dark:text-gray-300 rounded-full text-[11px] font-bold">
                    Electronic records
                  </span>
                </div>
              </div><div className="flex flex-col sm:flex-row gap-4 w-full lg:max-w-[50%] items-stretch"><div className="flex-1 bg-gray-50 dark:bg-[#1A1820] border border-gray-150 dark:border-zinc-850 rounded-2xl p-4 flex flex-col gap-3 text-left">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold text-gray-400 uppercase">Appointment Status</span>
                    <span className="text-teal font-extrabold text-[10px] bg-teal/10 px-2 py-0.5 rounded-full flex items-center gap-0.5">
                      <FiTrendingUp size={10} /> +12%
                    </span>
                  </div><div className="h-16 w-full mt-2 relative">
                    <svg viewBox="0 0 100 40" className="w-full h-full text-primary overflow-visible">
                      <defs>
                        <linearGradient id="chartGlow" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="var(--color-primary)" stopOpacity="0.25"/>
                          <stop offset="100%" stopColor="var(--color-primary)" stopOpacity="0"/>
                        </linearGradient>
                      </defs>
                      <path d="M 0 35 Q 20 30 40 18 T 80 10 T 100 2" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
                      <path d="M 0 35 Q 20 30 40 18 T 80 10 T 100 2 L 100 40 L 0 40 Z" fill="url(#chartGlow)" /><circle cx="80" cy="10" r="4.5" className="fill-white stroke-primary stroke-2 shadow-sm animate-pulse" />
                    </svg>
                  </div>
                  <div className="flex justify-between items-center text-[8px] text-gray-400 font-bold border-t border-gray-100 dark:border-zinc-800 pt-2">
                    <span>Mon</span>
                    <span>Wed</span>
                    <span>Fri</span>
                    <span>Sun</span>
                  </div>
                </div><div className="flex-1 bg-white dark:bg-[#1C1A22] border border-gray-150 dark:border-zinc-800 rounded-2xl p-4 flex flex-col gap-3 shadow-custom-sm text-left">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-full bg-teal-light text-teal flex items-center justify-center overflow-hidden">
                      <img src="https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=100&q=80" alt="Doctor" className="w-full h-full object-cover" loading="lazy" width="24" height="24" />
                    </div>
                    <div className="flex flex-col">
                      <h4 className="text-[10px] font-black text-darkBg dark:text-lightBg leading-none">Dr. Miles</h4>
                      <span className="text-[7px] text-gray-400">Cardiologist</span>
                    </div>
                  </div>
                  <div className="bg-gray-50 dark:bg-zinc-900 border border-gray-100 dark:border-zinc-800/80 rounded-lg p-2 flex flex-col gap-1.5">
                    <div className="flex items-center justify-between text-[8px]">
                      <span className="text-gray-400 font-bold">DATE</span>
                      <span className="text-darkBg dark:text-lightBg font-extrabold">Oct 8, 2026</span>
                    </div>
                    <div className="flex items-center justify-between text-[8px]">
                      <span className="text-gray-400 font-bold">TIME</span>
                      <span className="text-darkBg dark:text-lightBg font-extrabold">10:30 AM</span>
                    </div>
                  </div>
                  <button className="w-full py-1 bg-primary text-white text-[8px] font-bold rounded hover:bg-primary-hover active:scale-95 transition-all">
                    Reschedule
                  </button>
                </div>
              </div>
            </motion.div>
          </div><div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full"><motion.div 
              className="group bg-white dark:bg-darkBg-secondary border border-gray-150 dark:border-zinc-800 rounded-3xl p-6 pb-0 flex flex-col justify-between min-h-[380px] shadow-custom-sm hover:shadow-custom-hover hover:border-primary dark:hover:border-primary transition-all duration-300 hover:-translate-y-1.5"
              variants={cardVariants}
            >
              <div className="mb-6">
                <div className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-amber-100 text-amber-600 mb-4 dark:bg-amber-900/30 dark:text-amber-400">
                  <FiFileText size={22} />
                </div>
                <h3 className="text-lg font-heading font-extrabold text-darkBg dark:text-lightBg mb-2 group-hover:text-primary transition-colors duration-300">
                  Online Prescription Services: Facilitate easy ordering
                </h3>
                <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
                  Get digital prescriptions sent directly to your local pharmacy for prompt pickup.
                </p>
              </div><div className="w-[85%] mx-auto bg-gray-50 dark:bg-[#1A1820] border border-gray-200 dark:border-zinc-850 border-b-0 rounded-t-2xl h-[150px] p-3 flex flex-col gap-2.5 transition-colors duration-300">
                <div className="flex justify-between items-center text-[10px] font-bold border-b border-gray-200 dark:border-zinc-800 pb-1.5">
                  <span className="text-primary flex items-center gap-1"><FiPaperclip /> Rx Details</span>
                  <span className="text-gray-400">Refill • 2 Left</span>
                </div>
                <div className="flex gap-2 items-center text-left text-[9px] bg-white dark:bg-darkBg-secondary p-1.5 rounded-lg border border-gray-100 dark:border-zinc-800 shadow-sm">
                  <div className="w-1.5 h-1.5 rounded-full bg-teal"></div>
                  <div className="flex flex-col">
                    <span className="font-extrabold text-darkBg dark:text-lightBg">Amoxicillin 500mg</span>
                    <span className="text-[7px] text-gray-400">Take 1 capsule 3x daily</span>
                  </div>
                </div>
                <div className="flex gap-2 items-center text-left text-[9px] bg-white dark:bg-darkBg-secondary p-1.5 rounded-lg border border-gray-100 dark:border-zinc-800 shadow-sm">
                  <div className="w-1.5 h-1.5 rounded-full bg-teal"></div>
                  <div className="flex flex-col">
                    <span className="font-extrabold text-darkBg dark:text-lightBg">Lisinopril 10mg</span>
                    <span className="text-[7px] text-gray-400">Take 1 tablet daily</span>
                  </div>
                </div>
              </div>
            </motion.div><motion.div 
              className="group bg-white dark:bg-darkBg-secondary border border-gray-150 dark:border-zinc-800 rounded-3xl p-6 pb-0 flex flex-col justify-between min-h-[380px] shadow-custom-sm hover:shadow-custom-hover hover:border-primary dark:hover:border-primary transition-all duration-300 hover:-translate-y-1.5"
              variants={cardVariants}
            >
              <div className="mb-6">
                <div className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-teal/10 text-teal mb-4 dark:bg-teal/20">
                  <FiGlobe size={22} />
                </div>
                <h3 className="text-lg font-heading font-extrabold text-darkBg dark:text-lightBg mb-2 group-hover:text-primary transition-colors duration-300">
                  Online global service we provide for any country
                </h3>
                <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
                  Access international clinical consultants and specialists anywhere around the world.
                </p>
              </div><div className="w-[85%] mx-auto bg-gray-50 dark:bg-[#1A1820] border border-gray-200 dark:border-zinc-850 border-b-0 rounded-t-2xl h-[150px] p-3 flex flex-col gap-2 transition-colors duration-300">
                <div className="text-[9px] font-black text-gray-400 uppercase text-left">Specialists Online</div>
                <div className="flex justify-between items-center mt-1 bg-white dark:bg-darkBg-secondary p-1.5 rounded-lg border border-gray-100 dark:border-zinc-800 shadow-sm text-left">
                  <div className="flex items-center gap-1.5">
                    <span className="text-[12px]">🇺🇸</span>
                    <span className="text-[9px] font-bold text-darkBg dark:text-lightBg">US Network</span>
                  </div>
                  <span className="w-1.5 h-1.5 rounded-full bg-teal animate-pulse"></span>
                </div>
                <div className="flex justify-between items-center bg-white dark:bg-darkBg-secondary p-1.5 rounded-lg border border-gray-100 dark:border-zinc-800 shadow-sm text-left">
                  <div className="flex items-center gap-1.5">
                    <span className="text-[12px]">🇬🇧</span>
                    <span className="text-[9px] font-bold text-darkBg dark:text-lightBg">UK Network</span>
                  </div>
                  <span className="w-1.5 h-1.5 rounded-full bg-teal animate-pulse"></span>
                </div>
              </div>
            </motion.div><motion.div 
              className="bg-gradient-to-br from-primary via-primary to-[#8A5CF5] border-none rounded-3xl p-6 text-white flex flex-col justify-between min-h-[380px] relative overflow-hidden group/cta shadow-custom-lg" 
              variants={cardVariants}
              whileHover={{ scale: 1.015 }}
              transition={{ duration: 0.3 }}
            >
              <div className="relative z-10 flex flex-col justify-center h-full text-left my-auto">
                <h3 className="text-xl sm:text-2xl font-heading font-black text-white mb-2 leading-tight">
                  Explore our more amazing services
                </h3>
                <p className="text-xs text-white/80 leading-relaxed mb-6">
                  Check out all services we offer to help guide your family healthcare plans.
                </p>
                <a 
                  href="#services-detail" 
                  className="inline-flex items-center gap-2 font-heading font-extrabold text-xs text-primary bg-white px-4 py-2.5 rounded-full shadow-custom-sm hover:bg-lightBg active:scale-95 transition-all self-start"
                  aria-label="Explore more services"
                >
                  <span>Explore More</span>
                  <FiArrowRight size={14} />
                </a>
              </div><div className="absolute -top-8 -right-8 w-24 h-24 rounded-full bg-white/5 pointer-events-none"></div>
              <div className="absolute -bottom-10 -left-10 w-32 h-32 rounded-full bg-white/5 pointer-events-none"></div>
            </motion.div>

          </div>
        </motion.div>
      </div>
    </section>
  );
}
export default Benefits;

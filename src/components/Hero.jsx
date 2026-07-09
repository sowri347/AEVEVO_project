import React, { useState } from 'react';
import { FiPhoneOff, FiPhone, FiStar } from 'react-icons/fi';

const DOCTOR_IMG = '/doctor_portrait.webp';


export function Hero() {
  const [isCalling, setIsCalling] = useState(true);
  const [callAnswered, setCallAnswered] = useState(false);

  return (
    <section id="home" className="relative pt-[120px] pb-16 md:pt-[160px] md:pb-24 overflow-hidden bg-lightBg dark:bg-darkBg transition-colors duration-300"><div className="absolute top-[20%] right-[-10%] w-[450px] h-[450px] bg-primary/10 rounded-full blur-[100px] pointer-events-none dark:bg-primary/5"></div>
      <div className="absolute bottom-[10%] left-[-10%] w-[350px] h-[350px] bg-teal/10 rounded-full blur-[80px] pointer-events-none dark:bg-teal/5"></div>

      <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center relative"><div 
          className="lg:col-span-7 flex flex-col items-start z-10"
          style={{ animation: 'heroFadeUp 0.8s ease-out both' }}
        ><div className="inline-flex items-center gap-2.5 p-1 pr-4 mb-6 bg-white dark:bg-darkBg-secondary border border-gray-150 dark:border-zinc-800 rounded-full shadow-custom-sm">
            <span className="px-2.5 py-1 text-[10px] font-extrabold font-heading text-white bg-primary rounded-full uppercase tracking-wider">
              New
            </span>
            <span className="text-[11px] font-bold text-gray-500 dark:text-gray-400">
              Best Medical for your health
            </span>
          </div><h1 className="text-4xl sm:text-5xl xl:text-[56px] font-heading font-extrabold leading-[1.1] tracking-tight text-darkBg dark:text-lightBg mb-6">
            Get <span className="text-gradient-purple">Premium</span> medical care for your best health
          </h1><p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 max-w-[520px] leading-relaxed mb-8">
            Doctors are specialized, online, who will give you clinical observations, prescription drugs, recommendations.
          </p><div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto mb-10">
            <button 
              onClick={() => {
                setIsCalling(true);
                setCallAnswered(false);
              }}
              className="inline-flex items-center justify-between sm:justify-start gap-4 px-6 py-3.5 font-heading text-sm font-extrabold rounded-full bg-primary text-white hover:bg-primary-hover shadow-custom-lg transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 text-left"
              aria-label="Make a Call"
            >
              <span>Make a Call</span>
              <div className="w-7 h-7 rounded-full bg-white text-primary flex items-center justify-center">
                <FiPhone className="w-3.5 h-3.5 fill-current" />
              </div>
            </button>
          </div><div className="flex items-center gap-4">
            <div className="flex items-center -space-x-3.5">
              <div className="w-10 h-10 rounded-full border-2 border-white dark:border-darkBg overflow-hidden bg-gray-200">
                <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80" alt="Customer 1" className="w-full h-full object-cover" loading="lazy" width="40" height="40" />
              </div>
              <div className="w-10 h-10 rounded-full border-2 border-white dark:border-darkBg overflow-hidden bg-gray-200">
                <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=80" alt="Customer 2" className="w-full h-full object-cover" loading="lazy" width="40" height="40" />
              </div>
              <div className="w-10 h-10 rounded-full border-2 border-white dark:border-darkBg overflow-hidden bg-gray-200">
                <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&q=80" alt="Customer 3" className="w-full h-full object-cover" loading="lazy" width="40" height="40" />
              </div>
              <div className="w-10 h-10 rounded-full border-2 border-white dark:border-darkBg overflow-hidden bg-gray-200">
                <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=100&q=80" alt="Customer 4" className="w-full h-full object-cover" loading="lazy" width="40" height="40" />
              </div>
            </div>

            <div className="flex flex-col">
              <span className="text-[11px] text-gray-600 dark:text-gray-500 font-bold uppercase tracking-wider">Happy Customer</span>
              <div className="flex items-center gap-2">
                <span className="font-heading text-lg font-extrabold text-darkBg dark:text-lightBg leading-none">10k+ reviews</span>
                <div className="flex text-amber-400 gap-0.5">
                  <FiStar size={13} className="fill-current" />
                  <FiStar size={13} className="fill-current" />
                  <FiStar size={13} className="fill-current" />
                  <FiStar size={13} className="fill-current" />
                  <FiStar size={13} className="fill-current" />
                </div>
              </div>
            </div>
          </div>
        </div><div 
          className="lg:col-span-5 flex justify-center items-center relative z-10"
          style={{ animation: 'heroFadeUp 0.9s ease-out 0.15s both' }}
        >
          <div className="relative w-full max-w-[420px] aspect-[0.95] flex justify-center items-end"><div className="absolute top-[10%] left-[10%] right-[10%] bottom-[5%] bg-gradient-to-tr from-pink-300/35 via-primary/20 to-teal-300/35 rounded-full blur-3xl z-0 pointer-events-none dark:from-pink-900/10 dark:via-primary/5 dark:to-teal-900/10"></div><div className="absolute top-[10%] right-[10%] w-20 h-20 border-[8px] border-primary/20 rounded-full z-0 opacity-40 animate-[pulse_3s_ease-in-out_infinite]"></div><img 
              src={DOCTOR_IMG}
              alt="Friendly healthcare professional doctor" 
              className="relative z-10 w-[82%] max-h-[460px] object-contain select-none" 
              fetchPriority="high"
              width="357"
              height="400"
            /><div
              className="absolute top-[25%] -left-8 md:-left-12 bg-white/90 dark:bg-[#1C1A22]/90 backdrop-blur-md border border-gray-100 dark:border-zinc-800/80 p-4 rounded-[20px] shadow-[0_15px_35px_rgba(106,90,224,0.12)] z-20 w-[240px] flex flex-col gap-3.5 transition-all duration-300 ease-out"
              style={{
                opacity: isCalling ? 1 : 0,
                transform: isCalling ? 'scale(1) translateX(0)' : 'scale(0.88) translateX(-12px)',
                pointerEvents: isCalling ? 'auto' : 'none',
              }}
              aria-live="polite"
              aria-label="Incoming call from Salina Gomez"
            ><div className="flex items-center justify-between border-b border-gray-100 dark:border-zinc-850 pb-2">
                <div className="flex items-center gap-1.5 font-heading text-xs font-black text-darkBg dark:text-lightBg">
                  <div className="w-4 h-4 bg-primary text-white rounded flex items-center justify-center text-[8px]">
                    +
                  </div>
                  <span>Medicare</span>
                </div>
                <span className="w-1.5 h-1.5 bg-teal rounded-full animate-ping"></span>
              </div><div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-primary/40 bg-gray-200 flex-shrink-0">
                  <img src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=100&q=80" alt="Caller avatar" className="w-full h-full object-cover" loading="lazy" width="40" height="40" />
                </div>
                <div className="flex flex-col text-left">
                  <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Calling...</span>
                  <span className="font-heading text-sm font-extrabold text-darkBg dark:text-lightBg leading-none mt-0.5">Salina Gomez</span>
                </div>
              </div><div className="flex justify-end gap-3 pt-1">
                {!callAnswered ? (
                  <>
                    <button 
                      onClick={() => setIsCalling(false)} 
                      className="flex items-center justify-center w-8 h-8 rounded-full bg-red-500 text-white hover:bg-red-600 hover:scale-105 active:scale-95 transition-all shadow-md shadow-red-500/20"
                      aria-label="Decline Call"
                    >
                      <FiPhoneOff size={13} />
                    </button>
                    <button 
                      onClick={() => setCallAnswered(true)} 
                      className="flex items-center justify-center w-8 h-8 rounded-full bg-green-500 text-white hover:bg-green-600 hover:scale-105 active:scale-95 animate-[bounce_1.5s_infinite] transition-all shadow-md shadow-green-500/20"
                      aria-label="Accept Call"
                    >
                      <FiPhone size={13} />
                    </button>
                  </>
                ) : (
                  <button 
                    onClick={() => {
                      setCallAnswered(false);
                      setIsCalling(false);
                    }} 
                    className="w-full py-1.5 rounded-lg bg-red-500 text-white hover:bg-red-600 font-heading text-[11px] font-bold flex items-center justify-center gap-1.5 transition-all shadow-md"
                    aria-label="Hang Up"
                  >
                    <FiPhoneOff size={11} />
                    <span>Hang Up</span>
                  </button>
                )}
              </div>
            </div><div 
              className="absolute bottom-10 -right-6 md:-right-10 bg-white/95 dark:bg-[#1C1A22]/95 backdrop-blur-md border border-gray-100 dark:border-zinc-800/80 px-4 py-2.5 rounded-full shadow-[0_15px_35px_rgba(106,90,224,0.12)] z-20 flex items-center gap-3.5"
              style={{ animation: 'floatY 4s ease-in-out infinite' }}
            >
              <button 
                onClick={() => alert('Microphone toggled')}
                className="w-8 h-8 rounded-full flex items-center justify-center bg-gray-100 dark:bg-zinc-800 text-gray-600 dark:text-gray-300 hover:bg-primary/10 hover:text-primary transition-all active:scale-90"
                aria-label="Toggle Microphone"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-4 h-4">
                  <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z" />
                  <path d="M19 10v2a7 7 0 0 1-14 0v-2M12 19v4M8 23h8" />
                </svg>
              </button>
              <button 
                onClick={() => alert('Camera toggled')}
                className="w-8 h-8 rounded-full flex items-center justify-center bg-gray-100 dark:bg-zinc-800 text-gray-600 dark:text-gray-300 hover:bg-primary/10 hover:text-primary transition-all active:scale-90"
                aria-label="Toggle Video"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-4 h-4">
                  <path d="M23 7l-7 5 7 5V7z" />
                  <rect x="1" y="5" width="15" height="14" rx="2" ry="2" />
                </svg>
              </button>
              <button 
                onClick={() => {
                  setCallAnswered(false);
                  setIsCalling(!isCalling);
                }}
                className={`w-8 h-8 rounded-full flex items-center justify-center transition-all active:scale-90 ${
                  isCalling ? 'bg-red-500 text-white hover:bg-red-600' : 'bg-green-500 text-white hover:bg-green-600'
                }`}
                aria-label={isCalling ? "End Call" : "Start Call"}
              >
                {isCalling ? <FiPhoneOff size={14} /> : <FiPhone size={14} />}
              </button>
              <button 
                onClick={() => alert('Adding participant')}
                className="w-8 h-8 rounded-full flex items-center justify-center bg-gray-100 dark:bg-zinc-800 text-gray-600 dark:text-gray-300 hover:bg-primary/10 hover:text-primary transition-all active:scale-90"
                aria-label="Add Participant"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-4 h-4">
                  <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                  <circle cx="8.5" cy="7" r="4" />
                  <line x1="20" y1="8" x2="20" y2="14" />
                  <line x1="23" y1="11" x2="17" y2="11" />
                </svg>
              </button>
            </div>

          </div>
        </div>

      </div>

    </section>
  );
}
export default Hero;

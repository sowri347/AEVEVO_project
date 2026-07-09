import React from 'react';
import { motion } from 'framer-motion';
import { FiPhone, FiArrowRight } from 'react-icons/fi';

import milesImg from '../assets/doctor_miles.webp';
import nguyenImg from '../assets/doctor_nguyen.webp';
import floresImg from '../assets/doctor_flores.webp';

export function Doctors() {
  const consultants = [
    {
      id: 1,
      name: 'Miles',
      specialty: 'Medicine Specialist',
      img: milesImg,
      rating: '4.9',
      desc: 'Offer programmatic clinical consultation, care, advice, and referral'
    },
    {
      id: 2,
      name: 'Nguyen',
      specialty: 'Gynaecologist',
      img: nguyenImg,
      rating: '4.8',
      desc: 'Offer programmatic clinical consultation, care, advice, and referral'
    },
    {
      id: 3,
      name: 'Flores',
      specialty: 'Senior Orthopedics',
      img: floresImg,
      rating: '4.9',
      desc: 'Offer programmatic clinical consultation, care, advice, and referral'
    }
  ];

  return (
    <section id="about" className="py-24 bg-lightBg dark:bg-darkBg transition-colors duration-300">
      <div className="container mx-auto px-6 flex flex-col gap-16"><div className="text-center max-w-[650px] mx-auto flex flex-col items-center gap-3">
          <h2 className="text-3xl sm:text-4xl font-heading font-extrabold tracking-tight text-darkBg dark:text-lightBg leading-tight">
            Collaborate with our best consultant by online
          </h2>
        </div><div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {consultants.map((doc, idx) => (
            <motion.div 
              key={doc.id} 
              className="group bg-white dark:bg-[#1C1A22] border border-gray-150 dark:border-zinc-800 rounded-[32px] overflow-hidden shadow-custom-sm hover:shadow-custom-hover hover:border-primary dark:hover:border-primary transition-all duration-300 flex flex-col items-center text-center p-6 pb-8 relative"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
            ><div className="relative w-44 h-44 rounded-full overflow-hidden bg-gray-50 dark:bg-zinc-900 border border-gray-100 dark:border-zinc-850 flex items-center justify-center mb-6">
                <img 
                  src={doc.img} 
                  alt={doc.name} 
                  className="w-full h-full object-cover select-none transition-transform duration-300 group-hover:scale-105" 
                  loading="lazy"
                  width="176"
                  height="176"
                />
              </div><div className="flex flex-col gap-2.5 items-center flex-grow">
                <h3 className="text-2xl font-heading font-extrabold text-darkBg dark:text-lightBg group-hover:text-primary transition-colors duration-300">
                  {doc.name}
                </h3>
                <span className="text-xs font-bold text-gray-600 dark:text-gray-400 uppercase tracking-widest">{doc.specialty}</span>
                <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 leading-relaxed max-w-[240px] mt-2">
                  {doc.desc}
                </p>
              </div><div className="mt-6">
                <button 
                  onClick={() => alert(`Initiating voice call consultation with Dr. ${doc.name}...`)}
                  className="flex items-center justify-center w-11 h-11 rounded-full bg-primary text-white hover:bg-primary-hover hover:scale-105 active:scale-95 transition-all shadow-md shadow-primary/20"
                  aria-label={`Call Doctor ${doc.name}`}
                >
                  <FiPhone className="w-4 h-4 fill-current" />
                </button>
              </div>
            </motion.div>
          ))}
        </div><motion.div 
          className="flex flex-col items-center gap-6 mt-6 max-w-[650px] mx-auto text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-sm sm:text-base text-gray-550 dark:text-gray-400 leading-relaxed font-medium">
            Patients can consult with healthcare providers from the comfort of their homes, <span className="text-darkBg dark:text-lightBg font-bold">eliminating travel time and costs.</span> Reduced waiting times.
          </p>
          <button 
            onClick={() => alert('Initiating voice call consultation...')}
            className="inline-flex items-center gap-3.5 px-6 py-3.5 font-heading text-sm font-extrabold rounded-full bg-primary text-white hover:bg-primary-hover shadow-custom-lg transition-all duration-350 hover:-translate-y-0.5 active:translate-y-0"
            aria-label="Make a call now"
          >
            <span>Make a call now</span>
            <div className="w-7 h-7 rounded-full bg-white text-primary flex items-center justify-center">
              <FiArrowRight className="w-3.5 h-3.5" />
            </div>
          </button>
        </motion.div>

      </div>
    </section>
  );
}
export default Doctors;

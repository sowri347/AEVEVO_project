import React, { useState, useEffect } from 'react';
import { FiSun, FiMoon, FiMenu, FiX } from 'react-icons/fi';
import { useTheme } from '../context/ThemeContext';

export function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Services', href: '#services' },
    { name: 'Blog', href: '#blog' },
    { name: 'About', href: '#about' },
  ];


  return (
    <header
      className={`fixed top-0 left-0 right-0 h-20 flex items-center z-[1000] transition-all duration-300 ${
        scrolled
          ? 'bg-white/80 dark:bg-darkBg/80 backdrop-blur-md border-b border-gray-100 dark:border-zinc-800 shadow-custom-sm h-[70px]'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="container mx-auto px-6 flex items-center justify-between w-full">
        <a
          href="#home"
          className="flex items-center gap-2 font-heading text-2xl font-extrabold select-none text-darkBg dark:text-lightBg"
          aria-label="MediCare Home"
        >
          <div className="flex items-center justify-center w-9 h-9 bg-teal-light text-teal rounded-lg transition-transform duration-300 hover:rotate-90 dark:bg-teal-darkLight">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
              <path d="M19 12H5M12 19V5" />
            </svg>
          </div>
          <span className="tracking-tight">
            Medi<span className="text-primary">Care</span>
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-10" aria-label="Main navigation">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="font-heading text-[0.95rem] font-medium text-gray-600 hover:text-primary dark:text-gray-300 dark:hover:text-primary transition-colors relative py-1 group"
            >
              {link.name}
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></span>
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <button
            onClick={toggleTheme}
            className="flex items-center justify-center w-10 h-10 rounded-full bg-lightBg-tertiary text-darkBg dark:bg-darkBg-tertiary dark:text-lightBg hover:bg-gray-200 dark:hover:bg-zinc-800 transition-all duration-200 active:scale-95"
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
          >
            {theme === 'light' ? <FiMoon size={20} /> : <FiSun size={20} />}
          </button>

          <div className="hidden md:flex items-center gap-5">
            <a
              href="#get-started"
              className="font-heading text-sm font-semibold text-gray-700 dark:text-gray-200 hover:text-primary dark:hover:text-primary transition-colors py-2"
            >
              Get Started
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center px-6 py-2.5 font-heading text-sm font-bold rounded-full bg-[#18181B] text-white hover:bg-[#27272A] dark:bg-white dark:text-[#18181B] dark:hover:bg-gray-100 transition-all duration-300 shadow-sm active:scale-95"
            >
              Contact Us
            </a>
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden flex items-center justify-center w-10 h-10 rounded-lg text-darkBg dark:text-lightBg hover:bg-lightBg-tertiary dark:hover:bg-darkBg-tertiary transition-colors"
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
          >
            {isOpen ? <FiX size={24} /> : <FiMenu size={24} />}
          </button>
        </div>
      </div>

      <nav
        id="mobile-menu"
        role="navigation"
        aria-label="Mobile navigation"
        className="absolute top-full left-0 right-0 bg-white dark:bg-darkBg-secondary border-b border-gray-100 dark:border-zinc-800 shadow-custom-md overflow-hidden md:hidden transition-all duration-300 ease-in-out"
        style={{
          maxHeight: isOpen ? '400px' : '0px',
          opacity: isOpen ? 1 : 0,
          pointerEvents: isOpen ? 'auto' : 'none',
        }}
      >
        <div className="flex flex-col p-6 gap-4">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="font-heading text-lg font-semibold text-darkBg dark:text-lightBg py-2 border-b border-gray-50 dark:border-zinc-900"
              onClick={() => setIsOpen(false)}
            >
              {link.name}
            </a>
          ))}
          <div className="flex flex-col gap-3 mt-4">
            <a
              href="#get-started"
              className="w-full text-center py-2.5 font-heading text-sm font-semibold text-gray-700 dark:text-gray-200 hover:text-primary dark:hover:text-primary transition-colors"
              onClick={() => setIsOpen(false)}
            >
              Get Started
            </a>
            <a
              href="#contact"
              className="w-full text-center px-4 py-3 font-heading text-sm font-bold rounded-full bg-[#18181B] text-white hover:bg-[#27272A] dark:bg-white dark:text-[#18181B] dark:hover:bg-gray-100 transition-all"
              onClick={() => setIsOpen(false)}
            >
              Contact Us
            </a>
          </div>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;

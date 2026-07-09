import React, { useState } from 'react';
import { FiFacebook, FiTwitter, FiInstagram, FiLinkedin } from 'react-icons/fi';

export function Footer() {
  const [email, setEmail] = useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email) return;
    alert(`Thank you for subscribing with ${email}!`);
    setEmail('');
  };

  const footerLinks = [
    {
      title: 'Company',
      links: [
        { name: 'About Us', href: '#about' },
        { name: 'Careers', href: '#careers' },
        { name: 'Contact Us', href: '#contact' },
        { name: 'Blog', href: '#blog' },
        { name: 'Press Kit', href: '#press' }
      ]
    },
    {
      title: 'Product',
      links: [
        { name: 'Features', href: '#services' },
        { name: 'Pricing', href: '#pricing' },
        { name: 'Integrations', href: '#integrations' },
        { name: 'Changelog', href: '#changelog' },
        { name: 'Roadmap', href: '#roadmap' }
      ]
    },
    {
      title: 'Solutions',
      links: [
        { name: 'Enterprise', href: '#enterprise' },
        { name: 'Small Business', href: '#small-business' },
        { name: 'Personal', href: '#personal' },
        { name: 'Developer', href: '#developer' },
        { name: 'Healthcare', href: '#services' }
      ]
    },
    {
      title: 'Resources',
      links: [
        { name: 'Documentation', href: '#docs' },
        { name: 'Guides', href: '#guides' },
        { name: 'Help Center', href: '#help' },
        { name: 'Community', href: '#community' },
        { name: 'API Status', href: '#status' }
      ]
    }
  ];

  return (
    <footer id="blog" className="bg-[#0F0E13] text-gray-400 pt-16 pb-8 transition-colors duration-300 border-t border-zinc-900/60">
      <div className="container mx-auto px-6 flex flex-col gap-12"><div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 pb-8 border-b border-zinc-900">
          <h3 className="text-3xl font-heading font-black text-white text-left">
            Let's Connect with us
          </h3>
          <div className="flex items-center gap-3 w-full sm:w-auto">
            <a 
              href="#get-started" 
              className="inline-flex items-center justify-center px-6 py-2.5 font-heading text-sm font-bold rounded-full bg-primary text-white hover:bg-primary-hover transition-all text-center w-full sm:w-auto"
            >
              Get Started
            </a>
            <a 
              href="#contact" 
              className="inline-flex items-center justify-center px-6 py-2.5 font-heading text-sm font-bold rounded-full border border-zinc-800 text-white hover:bg-zinc-900 transition-all text-center w-full sm:w-auto"
            >
              Contact Us
            </a>
          </div>
        </div><div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start pt-4"><div className="lg:col-span-5 flex flex-col items-start gap-6 max-w-[420px] text-left"><div className="flex items-center gap-2 font-heading text-2xl font-extrabold text-white">
              <div className="flex items-center justify-center w-9 h-9 bg-primary/20 text-primary rounded-lg">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-5 h-5">
                  <path d="M19 12H5M12 19V5" />
                </svg>
              </div>
              <span className="tracking-tight">Medi<span className="text-primary">Care</span></span>
            </div><div className="flex flex-col gap-3 w-full">
              <span className="text-xs font-bold text-gray-500 uppercase tracking-widest">
                Subscribe our newsletter for update
              </span>
              <form 
                onSubmit={handleSubscribe} 
                className="flex w-full bg-[#17161B] border border-zinc-850 p-1.5 rounded-full focus-within:border-primary transition-all duration-300"
              >
                <input 
                  type="email" 
                  placeholder="Enter your email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full text-xs text-white bg-transparent outline-none focus:ring-0 placeholder-zinc-700 px-3.5"
                  required
                  aria-label="Email address"
                />
                <button 
                  type="submit" 
                  className="bg-primary hover:bg-primary-hover text-white text-xs font-bold px-6 py-2.5 rounded-full transition-all active:scale-95 flex-shrink-0"
                  aria-label="Subscribe"
                >
                  Subscribe
                </button>
              </form>
            </div><div className="flex gap-3 flex-wrap pt-2">
              <a href="#ios" className="flex items-center gap-2 border border-zinc-850 bg-[#17161B] hover:border-gray-600 px-4 py-2 rounded-xl text-white transition-all" aria-label="Download on App Store">
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 flex-shrink-0">
                  <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 4.17c.66-.81 1.11-1.93.99-3.06-1 .04-2.22.67-2.94 1.5-.63.73-1.18 1.9-1.03 3 .12.98.67 1.83 1.76 1.83 1.1-.03 2.22-.67 2.94-1.5z"/>
                </svg>
                <div className="flex flex-col text-left">
                  <span className="text-[7px] text-gray-550 uppercase leading-none mb-0.5">Download on the</span>
                  <span className="font-heading text-xs font-bold leading-none">App Store</span>
                </div>
              </a>

              <a href="#android" className="flex items-center gap-2 border border-zinc-850 bg-[#17161B] hover:border-gray-600 px-4 py-2 rounded-xl text-white transition-all" aria-label="Get it on Google Play">
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 flex-shrink-0">
                  <path d="M5.25 3h13.5C19.99 3 21 4.01 21 5.25v13.5c0 1.24-1.01 2.25-2.25 2.25H5.25C4.01 21 3 19.99 3 18.75V5.25C3 4.01 4.01 3 5.25 3m10.12 11.06L9.67 8.36L8.41 9.62L12.79 14l-4.38 4.38l1.26 1.26l5.7-5.7c.39-.39.39-1.03 0-1.42z"/>
                </svg>
                <div className="flex flex-col text-left">
                  <span className="text-[7px] text-gray-550 uppercase leading-none mb-0.5">GET IT ON</span>
                  <span className="font-heading text-xs font-bold leading-none">Google Play</span>
                </div>
              </a>
            </div>
          </div><div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-4 gap-8 w-full">
            {footerLinks.map((group) => (
              <div key={group.title} className="flex flex-col gap-4 text-left">
                <h4 className="font-heading text-sm font-extrabold text-white tracking-wider uppercase">
                  {group.title}
                </h4>
                <ul className="flex flex-col gap-2.5 list-none">
                  {group.links.map((link) => (
                    <li key={link.name}>
                      <a href={link.href} className="text-xs text-gray-500 hover:text-primary transition-all hover:pl-0.5">
                        {link.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

        </div><div className="border-t border-zinc-950 pt-8 mt-4 flex flex-col sm:flex-row justify-between items-center gap-4">
          <span className="text-[11px] text-gray-600">
            Designed by Peerbits. Accessibility • Terms • Cookies • Privacy
          </span><div className="flex items-center gap-3">
            <a href="#facebook" className="flex items-center justify-center w-8.5 h-8.5 rounded-full bg-[#17161B] border border-zinc-850 text-gray-500 hover:bg-primary hover:border-primary hover:text-white transition-all hover:-translate-y-0.5" aria-label="Facebook">
              <FiFacebook size={14} />
            </a>
            <a href="#twitter" className="flex items-center justify-center w-8.5 h-8.5 rounded-full bg-[#17161B] border border-zinc-850 text-gray-500 hover:bg-primary hover:border-primary hover:text-white transition-all hover:-translate-y-0.5" aria-label="Twitter">
              <FiTwitter size={14} />
            </a>
            <a href="#instagram" className="flex items-center justify-center w-8.5 h-8.5 rounded-full bg-[#17161B] border border-zinc-850 text-gray-500 hover:bg-primary hover:border-primary hover:text-white transition-all hover:-translate-y-0.5" aria-label="Instagram">
              <FiInstagram size={14} />
            </a>
            <a href="#linkedin" className="flex items-center justify-center w-8.5 h-8.5 rounded-full bg-[#17161B] border border-zinc-850 text-gray-500 hover:bg-primary hover:border-primary hover:text-white transition-all hover:-translate-y-0.5" aria-label="LinkedIn">
              <FiLinkedin size={14} />
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
}
export default Footer;

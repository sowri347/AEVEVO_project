import React, { useState, useEffect, useRef } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';

const loadCompanyLogos = () => import('./components/CompanyLogos').then(m => m.CompanyLogos);
const loadBenefits = () => import('./components/Benefits').then(m => m.Benefits);
const loadDoctors = () => import('./components/Doctors').then(m => m.Doctors);
const loadMedicalFeatures = () => import('./components/MedicalFeatures').then(m => m.MedicalFeatures);
const loadCTA = () => import('./components/CTA').then(m => m.CTA);
const loadFooter = () => import('./components/Footer').then(m => m.Footer);

function LazySection({ load, height, delay }) {
  const [Component, setComponent] = useState(null);
  const ref = useRef(null);

  useEffect(() => {
    let timer;
    let observer;
    let active = true;

    const loadNow = () => {
      if (!active) return;
      if (timer) clearTimeout(timer);
      if (observer) observer.disconnect();
      load().then((comp) => {
        if (active) setComponent(() => comp);
      });
    };

    timer = setTimeout(loadNow, delay);

    if (ref.current && typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) loadNow();
        },
        { rootMargin: '300px' }
      );
      observer.observe(ref.current);
    }

    return () => {
      active = false;
      if (timer) clearTimeout(timer);
      if (observer) observer.disconnect();
    };
  }, [load, delay]);

  if (!Component) {
    return <div ref={ref} aria-hidden="true" style={{ height, contain: 'strict' }} />;
  }

  return <Component />;
}

function App() {
  return (
    <ThemeProvider>
      <Navbar />
      <main>
        <Hero />
        <LazySection load={loadCompanyLogos} height="120px" delay={150} />
        <LazySection load={loadBenefits} height="900px" delay={500} />
        <LazySection load={loadDoctors} height="600px" delay={750} />
        <LazySection load={loadMedicalFeatures} height="550px" delay={1000} />
        <LazySection load={loadCTA} height="220px" delay={1200} />
      </main>
      <LazySection load={loadFooter} height="500px" delay={1400} />
    </ThemeProvider>
  );
}

export default App;

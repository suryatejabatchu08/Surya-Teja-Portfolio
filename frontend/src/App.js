import React, { useEffect } from 'react';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Achievements from './components/Achievements';
import Contact from './components/Contact';
import Navigation from './components/Navigation';
import usePortfolioMotion from './usePortfolioMotion';
import './App.css';

export default function App() {
  usePortfolioMotion();

  useEffect(() => {
    // A new tab can resolve its fragment before React has rendered the section.
    const target = document.getElementById(window.location.hash.slice(1));
    if (!target) return;
    let cancelled = false;
    document.fonts.ready.then(() => {
      if (!cancelled) target.scrollIntoView({ behavior: 'instant' });
    });
    return () => { cancelled = true; };
  }, []);

  return (
    <>
      <Navigation />
      <main className="wrap">
        <Hero />
        <About />
        <Projects />
        <Experience />
        <Achievements />
      </main>
      <Contact />
    </>
  );
}

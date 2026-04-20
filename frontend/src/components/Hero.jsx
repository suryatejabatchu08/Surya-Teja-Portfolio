import React from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, ArrowDown } from 'lucide-react';
import { Button } from './ui/button';

export const Hero = () => {
  const handleScroll = (id) => {
    const element = document.querySelector(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center pt-24 pb-16 px-4 sm:px-6">
      <div className="container mx-auto max-w-7xl">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-6 sm:space-y-8 z-10"
          >
            <div className="space-y-4">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="inline-block"
              >
                <span className="px-4 py-2 bg-primary border-4 border-black text-white font-bold text-sm sm:text-base shadow-[4px_4px_0px_0px_#000000]">
                  🕷️ Hey, I'm
                </span>
              </motion.div>
              
              <motion.h1
                className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black leading-tight"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <span className="text-foreground">Surya Teja</span>
                <br />
                <span className="text-brutal-primary">Batchu</span>
              </motion.h1>
              
              <motion.p
                className="text-xl sm:text-2xl md:text-3xl font-bold"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                Full-Stack Developer & AI Engineer
              </motion.p>
              
              <motion.p
                className="text-base sm:text-lg md:text-xl text-foreground/80 max-w-xl leading-relaxed font-semibold"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
              >
                Computer Science student at SRM University AP, building end-to-end web applications 
                and intelligent AI systems. From React frontends to FastAPI backends, and everything in between!
              </motion.p>
            </div>

            {/* CTA Buttons */}
            <motion.div
              className="flex flex-col sm:flex-row flex-wrap gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              <Button
                size="lg"
                className="bg-primary text-white hover:bg-primary border-4 border-black font-bold shadow-[6px_6px_0px_0px_#000000] hover:shadow-[8px_8px_0px_0px_#000000] hover:translate-x-[-2px] hover:translate-y-[-2px] transition-all w-full sm:w-auto"
                onClick={() => handleScroll('#projects')}
              >
                🕸️ View My Work
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="bg-secondary text-white border-4 border-black font-bold shadow-[6px_6px_0px_0px_#000000] hover:shadow-[8px_8px_0px_0px_#000000] hover:translate-x-[-2px] hover:translate-y-[-2px] transition-all w-full sm:w-auto"
                onClick={() => handleScroll('#contact')}
              >
                Get in Touch
              </Button>
            </motion.div>

            {/* Social Links */}
            <motion.div
              className="flex items-center gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
            >
              <a
                href="https://github.com/suryatejabatchu08"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-white border-4 border-black shadow-[4px_4px_0px_0px_#000000] hover:shadow-[6px_6px_0px_0px_#000000] hover:translate-x-[-2px] hover:translate-y-[-2px] transition-all"
              >
                <Github size={24} />
              </a>
              <a
                href="https://linkedin.com/in/surya-teja-batchu"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-white border-4 border-black shadow-[4px_4px_0px_0px_#000000] hover:shadow-[6px_6px_0px_0px_#000000] hover:translate-x-[-2px] hover:translate-y-[-2px] transition-all"
              >
                <Linkedin size={24} />
              </a>
              <a
                href="mailto:suryateja566023145@gmail.com"
                className="p-3 bg-white border-4 border-black shadow-[4px_4px_0px_0px_#000000] hover:shadow-[6px_6px_0px_0px_#000000] hover:translate-x-[-2px] hover:translate-y-[-2px] transition-all"
              >
                <Mail size={24} />
              </a>
            </motion.div>
          </motion.div>

          {/* Right Content - Spiderman Themed Hero Image */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="relative mt-8 lg:mt-0"
          >
            <div className="relative">
              {/* Spiderman themed hero card */}
              <div className="brutal-card p-6 sm:p-8 bg-white relative overflow-hidden">
                {/* Spider web background pattern */}
                <div className="absolute inset-0 opacity-10">
                  <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                      <pattern id="web" x="0" y="0" width="100" height="100" patternUnits="userSpaceOnUse">
                        <circle cx="50" cy="50" r="2" fill="black"/>
                        <line x1="50" y1="50" x2="50" y2="0" stroke="black" strokeWidth="1"/>
                        <line x1="50" y1="50" x2="100" y2="25" stroke="black" strokeWidth="1"/>
                        <line x1="50" y1="50" x2="100" y2="75" stroke="black" strokeWidth="1"/>
                        <line x1="50" y1="50" x2="50" y2="100" stroke="black" strokeWidth="1"/>
                        <line x1="50" y1="50" x2="0" y2="75" stroke="black" strokeWidth="1"/>
                        <line x1="50" y1="50" x2="0" y2="25" stroke="black" strokeWidth="1"/>
                        <circle cx="50" cy="50" r="15" fill="none" stroke="black" strokeWidth="0.5"/>
                        <circle cx="50" cy="50" r="30" fill="none" stroke="black" strokeWidth="0.5"/>
                      </pattern>
                    </defs>
                    <rect width="100%" height="100%" fill="url(#web)"/>
                  </svg>
                </div>
                
                {/* Main illustration area */}
                <div className="relative z-10 space-y-6">
                  {/* Spiderman mask icon */}
                  <div className="flex justify-center mb-6">
                    <div className="relative">
                      <div className="w-32 h-32 bg-primary border-4 border-black shadow-[6px_6px_0px_0px_#000000] relative overflow-hidden">
                        {/* Spiderman mask eyes */}
                        <div className="absolute top-8 left-4 w-12 h-10 bg-white border-2 border-black transform -skew-x-12" 
                          style={{ clipPath: 'polygon(20% 0%, 100% 0%, 80% 100%, 0% 100%)' }} />
                        <div className="absolute top-8 right-4 w-12 h-10 bg-white border-2 border-black transform skew-x-12" 
                          style={{ clipPath: 'polygon(0% 0%, 80% 0%, 100% 100%, 20% 100%)' }} />
                        {/* Web pattern on mask */}
                        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 128 128">
                          <line x1="64" y1="0" x2="64" y2="128" stroke="black" strokeWidth="2"/>
                          <line x1="0" y1="64" x2="128" y2="64" stroke="black" strokeWidth="2"/>
                          <circle cx="64" cy="64" r="40" fill="none" stroke="black" strokeWidth="1.5"/>
                          <circle cx="64" cy="64" r="20" fill="none" stroke="black" strokeWidth="1.5"/>
                        </svg>
                      </div>
                      <div className="absolute -top-2 -right-2 w-8 h-8 bg-secondary border-2 border-black" />
                      <div className="absolute -bottom-2 -left-2 w-8 h-8 bg-secondary border-2 border-black" />
                    </div>
                  </div>
                  
                  {/* Code blocks */}
                  <div className="space-y-3">
                    <div className="bg-secondary/90 border-4 border-black p-4 font-mono text-white text-sm">
                      <p className="font-bold">&lt;Developer /&gt;</p>
                      <p className="text-xs mt-1 opacity-80">Building web experiences</p>
                    </div>
                    
                    <div className="bg-primary border-4 border-black p-3 flex items-center justify-between">
                      <span className="font-bold text-white text-sm">🕸️ Web Slinging</span>
                      <div className="flex gap-1">
                        <div className="w-2 h-2 bg-white" />
                        <div className="w-2 h-2 bg-white" />
                        <div className="w-2 h-2 bg-white" />
                      </div>
                    </div>
                    
                    <div className="bg-white border-4 border-black p-3 flex items-center gap-2">
                      <div className="w-3 h-3 bg-primary border-2 border-black" />
                      <span className="font-bold text-sm">AI/ML Powers</span>
                      <span className="ml-auto text-xs font-bold">ACTIVE</span>
                    </div>
                  </div>
                  
                  {/* Spider icon at bottom */}
                  <div className="flex justify-center pt-4">
                    <div className="text-4xl">🕷️</div>
                  </div>
                </div>
              </div>
              
              {/* Stats card overlay */}
              <div className="absolute -bottom-6 -right-6 bg-primary border-4 border-black p-4 sm:p-6 shadow-[8px_8px_0px_0px_#000000] max-w-[280px]">
                <div className="space-y-2">
                  <h3 className="text-sm font-bold text-white flex items-center gap-2">
                    🕷️ Quick Stats
                  </h3>
                  <div className="flex gap-4">
                    <div className="text-center">
                      <p className="text-2xl sm:text-3xl font-black text-white">200+</p>
                      <p className="text-xs text-white font-bold">Problems</p>
                    </div>
                    <div className="text-center">
                      <p className="text-2xl sm:text-3xl font-black text-white">3+</p>
                      <p className="text-xs text-white font-bold">Wins</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 hidden sm:block"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <button
          onClick={() => handleScroll('#about')}
          className="p-3 bg-primary border-4 border-black shadow-[4px_4px_0px_0px_#000000]"
          aria-label="Scroll down"
        >
          <ArrowDown size={24} className="text-white" />
        </button>
      </motion.div>
    </section>
  );
};

export default Hero;

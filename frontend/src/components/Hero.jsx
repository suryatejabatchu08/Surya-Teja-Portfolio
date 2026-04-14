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
                Data Scientist & AI Engineer
              </motion.p>
              
              <motion.p
                className="text-base sm:text-lg md:text-xl text-foreground/80 max-w-xl leading-relaxed font-semibold"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
              >
                Computer Science student at SRM University AP, passionate about building intelligent systems 
                and solving complex problems with AI/ML.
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

          {/* Right Content - Illustration */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="relative mt-8 lg:mt-0"
          >
            <div className="relative">
              {/* Main illustration */}
              <div className="brutal-card p-6 sm:p-8 bg-white">
                <img 
                  src="https://static.prod-images.emergentagent.com/jobs/0499a619-ccd5-4248-a49d-04094e457b94/images/9d3443a3b9d6a9602ce3f7e24cff2414d597d14ee0e21afcd75e3e76e8ef0aac.png"
                  alt="Developer illustration"
                  className="w-full h-auto"
                />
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

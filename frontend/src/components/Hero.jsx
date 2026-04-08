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
    <section id="hero" className="relative min-h-screen flex items-center justify-center pt-20 pb-16 px-4">
      <div className="container mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div className="space-y-4">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="inline-block"
              >
                <span className="px-4 py-2 rounded-full text-sm font-medium glass-card text-accent">
                  👋 Hello, I'm
                </span>
              </motion.div>
              
              <motion.h1
                className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                <span className="text-foreground">Surya Teja</span>
                <br />
                <span className="text-gradient">Batchu</span>
              </motion.h1>
              
              <motion.p
                className="text-xl sm:text-2xl text-muted-foreground font-medium"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
              >
                Data Scientist & AI Engineer
              </motion.p>
              
              <motion.p
                className="text-base sm:text-lg text-muted-foreground max-w-xl leading-relaxed"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
              >
                Computer Science student at SRM University AP, passionate about building intelligent systems 
                and solving complex problems with AI/ML. Specialized in NLP, LangChain, and scalable backend architectures.
              </motion.p>
            </div>

            {/* CTA Buttons */}
            <motion.div
              className="flex flex-wrap gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
            >
              <Button
                size="lg"
                className="bg-accent text-accent-foreground hover:bg-accent/90 glow"
                onClick={() => handleScroll('#projects')}
              >
                View My Work
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="glass-card glass-hover border-border"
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
              transition={{ delay: 0.7 }}
            >
              <a
                href="https://github.com/suryatejabatchu08"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-full glass-card glass-hover text-foreground hover:text-accent transition-colors"
              >
                <Github size={24} />
              </a>
              <a
                href="https://linkedin.com/in/surya-teja-batchu"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-full glass-card glass-hover text-foreground hover:text-accent transition-colors"
              >
                <Linkedin size={24} />
              </a>
              <a
                href="mailto:suryateja566023145@gmail.com"
                className="p-3 rounded-full glass-card glass-hover text-foreground hover:text-accent transition-colors"
              >
                <Mail size={24} />
              </a>
            </motion.div>
          </motion.div>

          {/* Right Content - Glassmorphic Card */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="relative"
          >
            <div className="glass-card p-8 rounded-2xl relative overflow-hidden">
              {/* Animated glow effect */}
              <motion.div
                className="absolute inset-0 opacity-20"
                animate={{
                  background: [
                    'radial-gradient(circle at 0% 0%, hsl(168 76% 55% / 0.3), transparent 50%)',
                    'radial-gradient(circle at 100% 100%, hsl(174 65% 35% / 0.3), transparent 50%)',
                    'radial-gradient(circle at 0% 0%, hsl(168 76% 55% / 0.3), transparent 50%)'
                  ]
                }}
                transition={{ duration: 5, repeat: Infinity }}
              />
              
              <div className="relative space-y-6">
                <div className="space-y-2">
                  <h3 className="text-sm font-medium text-muted-foreground">Currently</h3>
                  <p className="text-lg font-semibold text-foreground">🎓 B.Tech CSE Student</p>
                  <p className="text-base text-muted-foreground">SRM University AP • GPA: 9.49/10</p>
                </div>
                
                <div className="h-px bg-border" />
                
                <div className="space-y-2">
                  <h3 className="text-sm font-medium text-muted-foreground">Recent Achievement</h3>
                  <p className="text-lg font-semibold text-foreground">🏆 1st Place Winner</p>
                  <p className="text-base text-muted-foreground">Code for Connection Hackathon (220+ teams)</p>
                </div>
                
                <div className="h-px bg-border" />
                
                <div className="space-y-2">
                  <h3 className="text-sm font-medium text-muted-foreground">Coding Stats</h3>
                  <div className="flex items-center gap-4">
                    <div>
                      <p className="text-2xl font-bold text-gradient">200+</p>
                      <p className="text-sm text-muted-foreground">Problems Solved</p>
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-gradient-gold">3+</p>
                      <p className="text-sm text-muted-foreground">Hackathons Won</p>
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
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <button
          onClick={() => handleScroll('#about')}
          className="p-2 rounded-full glass-card text-accent hover:text-accent/80 transition-colors"
          aria-label="Scroll down"
        >
          <ArrowDown size={24} />
        </button>
      </motion.div>
    </section>
  );
};

export default Hero;
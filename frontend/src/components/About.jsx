import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { GraduationCap, Award, Code2 } from 'lucide-react';
import { Card, CardContent } from './ui/card';

export const About = () => {
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const stats = [
    {
      icon: GraduationCap,
      value: '9.49',
      label: 'GPA',
      color: 'bg-primary'
    },
    {
      icon: Code2,
      value: '200+',
      label: 'Problems',
      color: 'bg-accent'
    },
    {
      icon: Award,
      value: '3+',
      label: 'Wins',
      color: 'bg-secondary'
    }
  ];

  return (
    <section id="about" ref={ref} className="py-16 sm:py-20 px-4 sm:px-6 bg-muted">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12 sm:mb-16"
        >
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black text-foreground mb-4">
            About <span className="text-brutal-primary">Me 🕷️</span>
          </h2>
          <p className="text-base sm:text-lg font-bold text-foreground/80 max-w-2xl mx-auto px-4">
            A passionate developer with a strong foundation in AI/ML
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-start">
          {/* Stats Cards */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="grid grid-cols-3 gap-3 sm:gap-4"
          >
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                >
                  <div className={`brutal-card ${stat.color} text-center h-full p-4 sm:p-6`}>
                    <Icon className="w-8 h-8 sm:w-10 sm:h-10 mx-auto mb-3 text-black" />
                    <p className="text-2xl sm:text-3xl font-black text-black mb-1">{stat.value}</p>
                    <p className="text-xs sm:text-sm font-bold text-black">{stat.label}</p>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>

          {/* About Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="space-y-5 sm:space-y-6 mt-8 lg:mt-0"
          >
            <div className="brutal-card bg-white p-6 sm:p-8">
              <h3 className="text-xl sm:text-2xl font-black text-foreground mb-4">
                🎓 Education
              </h3>
              <div>
                <p className="text-base sm:text-lg font-bold text-foreground">B.Tech Computer Science</p>
                <p className="text-sm sm:text-base font-bold text-secondary">Minor in Mathematics</p>
                <p className="text-xs sm:text-sm font-semibold text-foreground/70 mt-1">SRM University AP • 2023 - Present</p>
                <p className="text-xs sm:text-sm font-semibold text-foreground/70">GPA: 9.49/10</p>
              </div>
            </div>

            <div className="brutal-card bg-white p-6 sm:p-8">
              <h3 className="text-xl sm:text-2xl font-black text-foreground mb-4">
                💡 What I Do
              </h3>
              <p className="text-sm sm:text-base font-semibold text-foreground/80 leading-relaxed">
                I'm a <span className="text-primary font-bold">full-stack developer</span> who builds complete web applications 
                from pixel-perfect frontends to robust backends. Whether it's crafting responsive UIs with React, 
                building scalable APIs with FastAPI, or integrating real-time features with WebRTC and WebSockets.
              </p>
              <p className="text-sm sm:text-base font-semibold text-foreground/80 leading-relaxed mt-3">
                Beyond web dev, I specialize in <span className="text-primary font-bold">AI/ML engineering</span> - developing 
                intelligent systems with LLMs, RAG pipelines, and vector databases. From NLP models to AI agents, 
                I bridge the gap between traditional development and cutting-edge AI technologies.
              </p>
            </div>

            <div className="brutal-card bg-accent p-6 sm:p-8">
              <h3 className="text-xl sm:text-2xl font-black text-black mb-4">
                🏅 Certifications
              </h3>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <div className="mt-1 w-3 h-3 bg-black flex-shrink-0" />
                  <div>
                    <p className="text-sm sm:text-base font-bold text-black">Oracle Java SE 17 Developer</p>
                    <p className="text-xs sm:text-sm font-semibold text-black/80">Oracle</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="mt-1 w-3 h-3 bg-black flex-shrink-0" />
                  <div>
                    <p className="text-sm sm:text-base font-bold text-black">AI Primer Certification</p>
                    <p className="text-xs sm:text-sm font-semibold text-black/80">Infosys Springboard</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
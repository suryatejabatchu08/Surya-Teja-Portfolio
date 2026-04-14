import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { Badge } from './ui/badge';

export const Skills = () => {
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const skillCategories = [
    {
      title: 'Languages',
      skills: ['C++', 'Java', 'Python', 'JavaScript', 'PHP', 'C'],
      color: 'bg-primary'
    },
    {
      title: 'Frameworks & Tools',
      skills: ['React', 'FastAPI', 'Git', 'GitHub', 'Linux', 'Shell', 'Figma'],
      color: 'bg-accent'
    },
    {
      title: 'Databases & Cloud',
      skills: ['MySQL', 'PostgreSQL', 'Supabase', 'GCP', 'Vercel'],
      color: 'bg-secondary'
    },
    {
      title: 'AI/ML',
      skills: ['Machine Learning', 'NLP', 'Hugging Face', 'LangChain', 'FAISS', 'ChromaDB', 'CrewAI'],
      color: 'bg-orange-500'
    },
    {
      title: 'Core CS',
      skills: ['DSA', 'OOP', 'DBMS', 'OS', 'Networks'],
      color: 'bg-pink-500'
    }
  ];

  return (
    <section id="skills" ref={ref} className="py-16 sm:py-20 px-4 sm:px-6">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12 sm:mb-16"
        >
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black text-foreground mb-4">
            Skills & <span className="text-brutal-primary">Expertise 🕸️</span>
          </h2>
          <div className="w-32 h-2 bg-primary mx-auto border-2 border-black" />
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ delay: categoryIndex * 0.1, duration: 0.5 }}
              className={`brutal-card ${category.color} p-5 sm:p-6 hover:translate-x-[-4px] hover:translate-y-[-4px] transition-transform`}
            >
              <h3 className="text-lg sm:text-xl font-black text-black mb-4">
                {category.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1 bg-white border-2 border-black text-xs font-bold text-black shadow-[2px_2px_0px_0px_#000000]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Coding illustration */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ delay: 0.6 }}
          className="mt-12 brutal-card bg-white p-8 text-center"
        >
          <h3 className="text-2xl font-black text-foreground mb-6 flex items-center justify-center gap-2">
            🕷️ 200+ Problems Solved - With Great Power Comes Great Code!
          </h3>
          <div className="max-w-md mx-auto bg-primary border-4 border-black p-4 shadow-[6px_6px_0px_0px_#000000]">
            <p className="text-white font-bold text-lg">Swinging through algorithms like Spidey through NYC!</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
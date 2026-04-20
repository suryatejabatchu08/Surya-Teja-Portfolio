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
      skills: ['C++', 'Java', 'Python', 'JavaScript', 'PHP', 'C', 'Dart'],
      color: 'bg-primary'
    },
    {
      title: 'Frameworks & Tools',
      skills: ['React', 'FastAPI', 'Node.js', 'Flutter', 'Git', 'GitHub', 'Docker', 'Linux', 'Shell', 'Figma'],
      color: 'bg-secondary'
    },
    {
      title: 'Databases & Cloud',
      skills: ['MySQL', 'PostgreSQL', 'MongoDB', 'Supabase', 'GCP', 'Vercel'],
      color: 'bg-primary'
    },
    {
      title: 'AI/ML',
      skills: ['Machine Learning', 'NLP', 'Hugging Face', 'LangChain', 'RAG', 'FAISS', 'ChromaDB', 'CrewAI'],
      color: 'bg-secondary'
    },
    {
      title: 'Core CS',
      skills: ['DSA', 'OOP', 'DBMS', 'OS', 'Networks'],
      color: 'bg-primary'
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
            🕷️ Coding Platforms - Web Slinging Through Code!
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
            {[
              { name: 'LeetCode', url: 'https://leetcode.com/u/suryateja6295' },
              { name: 'Code360', url: 'https://www.naukri.com/code360/profile/2ca4cddb-79f5-46c2-a844-d2e4e610b371' },
              { name: 'HackerRank', url: 'https://www.hackerrank.com/profile/AP23110010549' },
              { name: 'CodeChef', url: 'https://www.codechef.com/users/suryateja6295' },
              { name: 'Codeforces', url: 'https://codeforces.com/profile/suryateja6295' }
            ].map((platform) => (
              <a
                key={platform.name}
                href={platform.url}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-primary border-4 border-black p-4 shadow-[4px_4px_0px_0px_#000000] hover:shadow-[6px_6px_0px_0px_#000000] hover:translate-x-[-2px] hover:translate-y-[-2px] transition-all block cursor-pointer"
              >
                <p className="font-black text-white text-sm">{platform.name}</p>
              </a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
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
      color: 'bg-accent/20 text-accent border-accent/30'
    },
    {
      title: 'Frameworks & Tools',
      skills: ['React', 'FastAPI', 'Git', 'GitHub', 'Linux', 'Shell Scripting', 'Figma'],
      color: 'bg-primary/20 text-primary border-primary/30'
    },
    {
      title: 'Databases & Cloud',
      skills: ['MySQL', 'PostgreSQL', 'Supabase', 'GCP', 'Vercel'],
      color: 'bg-secondary/20 text-secondary border-secondary/30'
    },
    {
      title: 'AI/ML',
      skills: ['Machine Learning', 'NLP', 'Hugging Face', 'LangChain', 'FAISS', 'ChromaDB', 'CrewAI'],
      color: 'bg-accent/20 text-accent border-accent/30'
    },
    {
      title: 'Core CS',
      skills: ['Data Structures & Algorithms', 'OOP', 'DBMS', 'Operating Systems', 'Computer Networks'],
      color: 'bg-primary/20 text-primary border-primary/30'
    }
  ];

  return (
    <section id="skills" ref={ref} className="py-16 sm:py-20 px-4 sm:px-6">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 sm:mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4">
            Skills & <span className="text-gradient">Expertise</span>
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto px-4">
            Technologies and tools I work with to build innovative solutions
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ delay: categoryIndex * 0.1, duration: 0.5 }}
              className="glass-card p-5 sm:p-6 rounded-xl space-y-4 hover:scale-105 transition-transform duration-300"
            >
              <h3 className="text-lg sm:text-xl font-semibold text-foreground mb-4">
                {category.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, skillIndex) => (
                  <motion.div
                    key={skill}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                    transition={{ delay: categoryIndex * 0.1 + skillIndex * 0.05, duration: 0.3 }}
                    whileHover={{ scale: 1.1 }}
                  >
                    <Badge 
                      variant="outline" 
                      className={`${category.color} px-2.5 sm:px-3 py-1 text-xs font-medium border transition-all duration-200 hover:shadow-lg`}
                    >
                      {skill}
                    </Badge>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Coding Profiles */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ delay: 0.6, duration: 0.5 }}
          className="mt-10 sm:mt-12 glass-card p-6 sm:p-8 rounded-xl"
        >
          <h3 className="text-xl sm:text-2xl font-semibold text-foreground mb-6 text-center">
            🏆 Coding Profiles
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
            {[
              { name: 'LeetCode', icon: '💻' },
              { name: 'CodeChef', icon: '🍳' },
              { name: 'HackerRank', icon: '🎯' },
              { name: 'Code360', icon: '⭐' }
            ].map((profile, index) => (
              <motion.div
                key={profile.name}
                whileHover={{ scale: 1.05, y: -5 }}
                className="glass-card p-4 rounded-lg text-center hover:border-accent/50 transition-all duration-300 cursor-pointer"
              >
                <span className="text-2xl sm:text-3xl mb-2 block">{profile.icon}</span>
                <p className="text-xs sm:text-sm font-medium text-foreground">{profile.name}</p>
                <p className="text-xs text-muted-foreground mt-1">Active Profile</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
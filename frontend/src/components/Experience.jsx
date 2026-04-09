import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { Briefcase, Calendar } from 'lucide-react';

export const Experience = () => {
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const experiences = [
    {
      company: 'CultureVo',
      role: 'Data Scientist',
      type: 'Remote',
      period: 'May 2025 - Aug 2025',
      description: [
        'Built efficient LLM API integrations, reducing latency by 25%',
        'Created AI agents with CrewAI achieving 95% query resolution'
      ],
      color: 'bg-primary'
    },
    {
      company: 'Infosys Springboard',
      role: 'AI Intern',
      type: 'Remote',
      period: 'May 2024 - July 2024',
      description: [
        'Led team of 5 to build handwritten digit recognition with LeNet5',
        'Deployed system using Flask, Docker, and Azure for scalable execution'
      ],
      color: 'bg-secondary'
    }
  ];

  return (
    <section id="experience" ref={ref} className="py-16 sm:py-20 px-4 sm:px-6 bg-muted">
      <div className="container mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12 sm:mb-16"
        >
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black text-foreground mb-4">
            Work <span className="text-brutal-secondary">Experience</span>
          </h2>
          <div className="w-32 h-2 bg-secondary mx-auto border-2 border-black" />
        </motion.div>

        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.company}
              initial={{ opacity: 0, x: -50 }}
              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
              transition={{ delay: index * 0.2, duration: 0.5 }}
            >
              <div className={`brutal-card ${exp.color} p-6 sm:p-8`}>
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 sm:gap-4 mb-4">
                  <div>
                    <h3 className="text-2xl sm:text-3xl font-black text-black flex items-center gap-2">
                      <Briefcase className="w-6 h-6 flex-shrink-0" />
                      <span>{exp.role}</span>
                    </h3>
                    <p className="text-lg sm:text-xl font-bold text-black/80 mt-1">{exp.company}</p>
                  </div>
                  <div className="flex items-center gap-2 px-3 py-2 bg-black text-white font-bold text-sm">
                    <Calendar className="w-4 h-4" />
                    <span>{exp.period}</span>
                  </div>
                </div>

                <span className="inline-block px-3 py-1 bg-white border-2 border-black text-xs font-bold mb-4">
                  {exp.type}
                </span>

                <ul className="space-y-3">
                  {exp.description.map((item, i) => (
                    <li key={i} className="flex items-start gap-3 text-black">
                      <span className="mt-2 w-2 h-2 bg-black flex-shrink-0" />
                      <span className="text-sm sm:text-base font-semibold">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { Briefcase, Calendar } from 'lucide-react';
import { Card, CardContent } from './ui/card';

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
        'Constructed efficient functions to integrate LLM APIs, reducing latency by 25% and improving throughput',
        'Built AI agents using CrewAI for real-time responses, achieving 95% query resolution within seconds'
      ],
      color: 'border-accent/30'
    },
    {
      company: 'Infosys Springboard',
      role: 'AI Intern',
      type: 'Remote',
      period: 'May 2024 - July 2024',
      description: [
        'Led a team of 5 interns to build a handwritten digit recognition system using LeNet5 in PyTorch',
        'Deployed the system using Flask, Docker, and Microsoft Azure for scalable cloud execution'
      ],
      color: 'border-primary/30'
    }
  ];

  return (
    <section id="experience" ref={ref} className="py-16 sm:py-20 px-4 sm:px-6">
      <div className="container mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 sm:mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4">
            Work <span className="text-gradient">Experience</span>
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto px-4">
            Professional journey and key contributions
          </p>
        </motion.div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-4 sm:left-8 top-0 bottom-0 w-px bg-gradient-to-b from-accent via-primary to-transparent hidden sm:block" />

          <div className="space-y-6 sm:space-y-8">
            {experiences.map((exp, index) => (
              <motion.div
                key={exp.company}
                initial={{ opacity: 0, x: -50 }}
                animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
                transition={{ delay: index * 0.2, duration: 0.5 }}
                className="relative"
              >
                {/* Timeline dot */}
                <div className="absolute left-2.5 sm:left-6 top-6 w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-accent border-4 border-background z-10 hidden sm:block" />

                <Card className={`glass-card glass-hover border ${exp.color} sm:ml-16 md:ml-20`}>
                  <CardContent className="p-5 sm:p-6 space-y-4">
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 sm:gap-4">
                      <div>
                        <h3 className="text-xl sm:text-2xl font-bold text-foreground flex items-center gap-2">
                          <Briefcase className="w-5 h-5 sm:w-6 sm:h-6 text-accent flex-shrink-0" />
                          <span className="break-words">{exp.role}</span>
                        </h3>
                        <p className="text-base sm:text-lg text-accent mt-1">{exp.company}</p>
                      </div>
                      <div className="flex items-center gap-2 px-3 py-1 rounded-full glass text-xs sm:text-sm flex-shrink-0">
                        <Calendar className="w-3 h-3 sm:w-4 sm:h-4" />
                        <span className="whitespace-nowrap">{exp.period}</span>
                      </div>
                    </div>

                    <div className="inline-block px-3 py-1 rounded-full bg-primary/20 text-primary text-xs font-medium">
                      {exp.type}
                    </div>

                    <ul className="space-y-3">
                      {exp.description.map((item, i) => (
                        <motion.li
                          key={i}
                          initial={{ opacity: 0, x: -20 }}
                          animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                          transition={{ delay: index * 0.2 + i * 0.1 }}
                          className="flex items-start gap-3 text-muted-foreground"
                        >
                          <span className="mt-2 w-1.5 h-1.5 rounded-full bg-accent flex-shrink-0" />
                          <span className="text-sm leading-relaxed">{item}</span>
                        </motion.li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
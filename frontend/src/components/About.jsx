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
      color: 'text-accent'
    },
    {
      icon: Code2,
      value: '200+',
      label: 'Problems Solved',
      color: 'text-primary'
    },
    {
      icon: Award,
      value: '3+',
      label: 'Hackathons Won',
      color: 'text-secondary'
    }
  ];

  return (
    <section id="about" ref={ref} className="py-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">
            About <span className="text-gradient">Me</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A passionate developer with a strong foundation in AI/ML and full-stack development
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left - Stats Cards */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="grid sm:grid-cols-3 gap-4"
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
                  <Card className="glass-card glass-hover border-border text-center">
                    <CardContent className="p-6">
                      <Icon className={`${stat.color} w-8 h-8 mx-auto mb-3`} />
                      <p className="text-3xl font-bold text-foreground mb-1">{stat.value}</p>
                      <p className="text-sm text-muted-foreground">{stat.label}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </motion.div>

          {/* Right - About Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="space-y-6"
          >
            <div className="glass-card p-8 rounded-xl space-y-4">
              <h3 className="text-2xl font-bold text-foreground mb-4">
                🎓 Education
              </h3>
              <div>
                <p className="text-lg font-semibold text-foreground">B.Tech Computer Science Engineering</p>
                <p className="text-base text-accent">Minor in Mathematics</p>
                <p className="text-sm text-muted-foreground mt-1">SRM University AP • 2023 - Present</p>
                <p className="text-sm text-muted-foreground">GPA: 9.49/10</p>
              </div>
            </div>

            <div className="glass-card p-8 rounded-xl space-y-4">
              <h3 className="text-2xl font-bold text-foreground mb-4">
                💡 What I Do
              </h3>
              <p className="text-base text-muted-foreground leading-relaxed">
                I specialize in building intelligent systems using cutting-edge AI/ML technologies. 
                My expertise spans from developing efficient LLM integrations and AI agents to creating 
                scalable full-stack applications with React and FastAPI.
              </p>
              <p className="text-base text-muted-foreground leading-relaxed">
                With a strong foundation in Data Structures & Algorithms and hands-on experience in 
                NLP, vector databases, and cloud deployment, I'm passionate about solving complex 
                real-world problems through code.
              </p>
            </div>

            <div className="glass-card p-8 rounded-xl">
              <h3 className="text-2xl font-bold text-foreground mb-4">
                🏅 Certifications
              </h3>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <div className="mt-1 w-2 h-2 rounded-full bg-accent flex-shrink-0" />
                  <div>
                    <p className="text-base font-medium text-foreground">Oracle Certified Professional: Java SE 17 Developer</p>
                    <p className="text-sm text-muted-foreground">Oracle</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="mt-1 w-2 h-2 rounded-full bg-accent flex-shrink-0" />
                  <div>
                    <p className="text-base font-medium text-foreground">Artificial Intelligence Primer Certification</p>
                    <p className="text-sm text-muted-foreground">Infosys Springboard</p>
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
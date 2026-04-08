import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { Trophy, Award, Medal, Users } from 'lucide-react';
import { Card, CardContent } from './ui/card';

export const Achievements = () => {
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const achievements = [
    {
      icon: Trophy,
      title: '1st Place',
      event: 'Code for Connection Hackathon',
      details: '220+ teams',
      organizer: 'Coding Club SRM AP',
      color: 'text-accent',
      bgColor: 'bg-accent/10',
      borderColor: 'border-accent/30'
    },
    {
      icon: Medal,
      title: '5th Place',
      event: 'Hackverse Hackathon',
      details: '120+ teams',
      organizer: 'JNTU Kakinada',
      color: 'text-primary',
      bgColor: 'bg-primary/10',
      borderColor: 'border-primary/30'
    },
    {
      icon: Award,
      title: 'Finalist',
      event: 'Odoo x SNS Coimbatore Hackathon',
      details: "'26 Edition",
      organizer: 'SNS Coimbatore',
      color: 'text-secondary',
      bgColor: 'bg-secondary/10',
      borderColor: 'border-secondary/30'
    }
  ];

  return (
    <section id="achievements" ref={ref} className="py-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">
            Achievements & <span className="text-gradient">Recognition</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Highlights from competitive programming and hackathons
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {achievements.map((achievement, index) => {
            const Icon = achievement.icon;
            return (
              <motion.div
                key={achievement.event}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
                transition={{ delay: index * 0.15, duration: 0.5 }}
                whileHover={{ scale: 1.05, rotate: 1 }}
              >
                <Card className={`glass-card glass-hover border ${achievement.borderColor} h-full`}>
                  <CardContent className="p-6 text-center space-y-4">
                    <div className={`inline-flex p-4 rounded-2xl ${achievement.bgColor}`}>
                      <Icon className={`w-10 h-10 ${achievement.color}`} />
                    </div>
                    <div>
                      <h3 className={`text-2xl font-bold ${achievement.color} mb-2`}>
                        {achievement.title}
                      </h3>
                      <p className="text-base font-semibold text-foreground mb-1">
                        {achievement.event}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {achievement.details}
                      </p>
                      <p className="text-xs text-muted-foreground mt-2">
                        {achievement.organizer}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>

        {/* Stats Banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ delay: 0.5 }}
          className="glass-card p-8 rounded-2xl"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div>
              <div className="text-4xl font-bold text-gradient mb-2">3+</div>
              <div className="text-sm text-muted-foreground">Hackathons Won</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-gradient mb-2">200+</div>
              <div className="text-sm text-muted-foreground">Problems Solved</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-gradient mb-2">2</div>
              <div className="text-sm text-muted-foreground">Certifications</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-gradient mb-2">9.49</div>
              <div className="text-sm text-muted-foreground">Academic GPA</div>
            </div>
          </div>
        </motion.div>

        {/* Team Leadership */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ delay: 0.6 }}
          className="mt-8 glass-card p-6 rounded-xl"
        >
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-full bg-accent/10">
              <Users className="w-6 h-6 text-accent" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-foreground">Team Leadership</h3>
              <p className="text-sm text-muted-foreground">
                Led a team of 5 interns at Infosys to build and deploy AI solutions
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Achievements;
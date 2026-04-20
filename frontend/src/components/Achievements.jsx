import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { Trophy, Medal, Award, Users } from 'lucide-react';

export const Achievements = () => {
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const achievements = [
    {
      icon: Trophy,
      title: '1st Place',
      event: 'Code for Connection',
      details: '220+ teams',
      organizer: 'Coding Club SRM AP',
      color: 'bg-primary'
    },
    {
      icon: Medal,
      title: '2nd Place',
      event: 'Singularity Lab Hackathon',
      details: 'Top performer',
      organizer: 'Singularity Lab',
      color: 'bg-secondary'
    },
    {
      icon: Medal,
      title: '5th Place',
      event: 'Hackverse Hackathon',
      details: '120+ teams',
      organizer: 'JNTU Kakinada',
      color: 'bg-primary'
    },
    {
      icon: Award,
      title: 'Finalist',
      event: 'Odoo x SNS Hackathon',
      details: "'26 Edition",
      organizer: 'SNS Coimbatore',
      color: 'bg-secondary'
    }
  ];

  return (
    <section id="achievements" ref={ref} className="py-16 sm:py-20 px-4 sm:px-6 bg-muted">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12 sm:mb-16"
        >
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black text-foreground mb-4">
            Achievements & <span className="text-brutal-primary">Wins 🏆</span>
          </h2>
          <div className="w-32 h-2 bg-primary mx-auto border-2 border-black" />
        </motion.div>

        {/* Achievement illustration */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
          transition={{ duration: 0.5 }}
          className="mb-12 text-center"
        >
          <div className="brutal-card bg-white p-8 max-w-md mx-auto">
            <img 
              src="https://static.prod-images.emergentagent.com/jobs/0499a619-ccd5-4248-a49d-04094e457b94/images/2d747c5d651e3af9c46425b5b9ffeacbb1b8b6e57e016d431f3fac822399aa6f.png"
              alt="Spiderman achievements illustration"
              className="w-full h-auto"
            />
          </div>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-12">
          {achievements.map((achievement, index) => {
            const Icon = achievement.icon;
            const bgColor = achievement.color === 'bg-primary' ? 'bg-primary' : 'bg-secondary';
            return (
              <motion.div
                key={achievement.event}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                transition={{ delay: index * 0.15, duration: 0.5 }}
              >
                <div className={`${bgColor} border-4 border-black p-6 text-center h-full shadow-[6px_6px_0px_0px_#000000] hover:shadow-[8px_8px_0px_0px_#000000] hover:translate-x-[-4px] hover:translate-y-[-4px] transition-all`}>
                  <div className="inline-flex p-4 bg-white border-2 border-black mb-4">
                    <Icon className="w-10 h-10 text-black" />
                  </div>
                  <div>
                    <h3 className="text-3xl font-black text-white mb-2">
                      {achievement.title}
                    </h3>
                    <p className="text-base font-bold text-white mb-1">
                      {achievement.event}
                    </p>
                    <p className="text-sm font-semibold text-white/90">
                      {achievement.details}
                    </p>
                    <p className="text-xs font-semibold text-white/80 mt-2">
                      {achievement.organizer}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Stats Banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ delay: 0.5 }}
          className="brutal-card bg-white p-8"
        >
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
            <div>
              <div className="text-4xl sm:text-5xl font-black text-brutal-primary mb-2">3+</div>
              <div className="text-sm font-bold">Hackathons Won</div>
            </div>
            <div>
              <div className="text-4xl sm:text-5xl font-black text-brutal-primary mb-2">200+</div>
              <div className="text-sm font-bold">Problems Solved</div>
            </div>
            <div>
              <div className="text-4xl sm:text-5xl font-black text-brutal-primary mb-2">2</div>
              <div className="text-sm font-bold">Certifications</div>
            </div>
            <div>
              <div className="text-4xl sm:text-5xl font-black text-brutal-primary mb-2">9.49</div>
              <div className="text-sm font-bold">Academic GPA</div>
            </div>
          </div>
        </motion.div>

        {/* Team Leadership */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ delay: 0.6 }}
          className="mt-8 brutal-card bg-accent p-6"
        >
          <div className="flex items-center gap-4">
            <div className="p-3 bg-black">
              <Users className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-lg font-black text-black">Team Leadership</h3>
              <p className="text-sm font-semibold text-black/80">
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
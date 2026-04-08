import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { ExternalLink, Github, Code2 } from 'lucide-react';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';

export const Projects = () => {
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const projects = [
    {
      title: 'BondBox',
      description: 'Built a collaborative virtual study-room platform with Pomodoro timer and session history. Implemented real-time video/voice calling using WebRTC and WebSockets for chat and presence tracking.',
      technologies: ['React', 'FastAPI', 'WebRTC', 'Redis', 'WebSockets'],
      github: '#',
      demo: '#',
      icon: '📚',
      gradient: 'from-accent/20 to-primary/20'
    },
    {
      title: 'Handwritten Digit Recognition',
      description: 'Built CNN models for handwritten digit classification on the MNIST dataset using LeNet5 architecture. Used PyTorch training loops and evaluation metrics for robust performance analysis.',
      technologies: ['Python', 'PyTorch', 'LeNet5', 'MNIST'],
      github: '#',
      demo: null,
      icon: '🧠',
      gradient: 'from-primary/20 to-secondary/20'
    },
    {
      title: 'Password Manager',
      description: 'Designed and executed a secure Password Manager application using C++. Incorporated cryptography techniques for secure password encryption and decryption to protect user credentials.',
      technologies: ['C++', 'Cryptography', 'Security'],
      github: '#',
      demo: null,
      icon: '🔒',
      gradient: 'from-secondary/20 to-accent/20'
    }
  ];

  return (
    <section id="projects" ref={ref} className="py-16 sm:py-20 px-4 sm:px-6">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 sm:mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4">
            Featured <span className="text-gradient">Projects</span>
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto px-4">
            A showcase of my technical skills and problem-solving abilities
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ delay: index * 0.15, duration: 0.5 }}
              whileHover={{ y: -8 }}
              className="h-full"
            >
              <Card className="glass-card border-border h-full flex flex-col hover:border-accent/30 transition-all duration-300 overflow-hidden group">
                {/* Gradient background on hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
                
                <CardHeader className="relative z-10 p-5 sm:p-6">
                  <div className="flex items-start justify-between mb-3">
                    <span className="text-3xl sm:text-4xl">{project.icon}</span>
                    <Code2 className="w-4 h-4 sm:w-5 sm:h-5 text-accent" />
                  </div>
                  <CardTitle className="text-lg sm:text-xl font-bold text-foreground">
                    {project.title}
                  </CardTitle>
                </CardHeader>
                
                <CardContent className="relative z-10 flex-grow p-5 sm:p-6 pt-0">
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed mb-4">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <Badge 
                        key={tech}
                        variant="outline" 
                        className="bg-primary/10 text-primary border-primary/20 text-xs"
                      >
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
                
                <CardFooter className="relative z-10 flex gap-2 mt-auto p-5 sm:p-6 pt-0">
                  {project.demo && (
                    <Button
                      variant="default"
                      size="sm"
                      className="flex-1 bg-accent text-accent-foreground hover:bg-accent/90 text-xs sm:text-sm"
                      onClick={() => window.open(project.demo, '_blank')}
                    >
                      <ExternalLink className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2" />
                      Live Demo
                    </Button>
                  )}
                  <Button
                    variant="outline"
                    size="sm"
                    className={`${project.demo ? 'flex-1' : 'w-full'} glass-card border-border hover:border-accent/50 text-xs sm:text-sm`}
                    onClick={() => window.open(project.github, '_blank')}
                  >
                    <Github className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2" />
                    Code
                  </Button>
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ delay: 0.6 }}
          className="mt-10 sm:mt-12 text-center"
        >
          <Button
            variant="outline"
            size="lg"
            className="glass-card glass-hover border-accent/30 w-full sm:w-auto"
            onClick={() => window.open('https://github.com/suryatejabatchu08', '_blank')}
          >
            <Github className="w-4 h-4 sm:w-5 sm:h-5 mr-2" />
            View More on GitHub
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
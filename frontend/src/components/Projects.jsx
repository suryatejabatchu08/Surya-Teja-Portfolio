import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';
import { Button } from './ui/button';

export const Projects = () => {
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const projects = [
    {
      title: 'Multilingual Govt Scheme System',
      description: 'RAG pipeline using HuggingFace embeddings and ChromaDB for government schemes. Multilingual NLP workflow supporting 13+ languages with translation, retrieval, and LLM generation.',
      technologies: ['Python', 'FastAPI', 'RAG', 'ChromaDB', 'LLMs'],
      github: 'https://github.com/suryatejabatchu08/CivInsight',
      demo: null,
      color: 'bg-primary'
    },
    {
      title: 'Hospital Management System',
      description: 'Comprehensive hospital management solution for patient records, appointments, billing, and medical staff coordination. Built with modern full-stack architecture.',
      technologies: ['Full-Stack', 'Database', 'System Design'],
      github: 'https://github.com/suryatejabatchu08/Hospital-Management-System',
      demo: null,
      color: 'bg-secondary'
    },
    {
      title: 'BondBox',
      description: 'Collaborative virtual study-room platform with Pomodoro timer, real-time video/voice calling using WebRTC and WebSockets.',
      technologies: ['React', 'FastAPI', 'WebRTC', 'Redis'],
      github: 'https://github.com/suryatejabatchu08/BondBox',
      demo: null,
      color: 'bg-primary'
    },
    {
      title: 'Digit Recognition',
      description: 'CNN model for handwritten digit classification using LeNet5 architecture on MNIST dataset with PyTorch.',
      technologies: ['Python', 'PyTorch', 'LeNet5'],
      github: 'https://github.com/suryatejabatchu08/Handwritten-Digit-Recognition-with-LeNet5-Model-in-Pytorch',
      demo: null,
      color: 'bg-secondary'
    },
    {
      title: 'Password Manager',
      description: 'Secure password manager with cryptographic techniques for password encryption and decryption.',
      technologies: ['C++', 'Cryptography'],
      github: 'https://github.com/suryatejabatchu08/Password-Manager',
      demo: null,
      color: 'bg-primary'
    }
  ];

  return (
    <section id="projects" ref={ref} className="py-16 sm:py-20 px-4 sm:px-6">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12 sm:mb-16"
        >
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black text-foreground mb-4">
            Featured <span className="text-brutal-primary">Projects</span>
          </h2>
          <div className="w-32 h-2 bg-primary mx-auto border-2 border-black" />
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ delay: index * 0.15, duration: 0.5 }}
            >
              <div className={`brutal-card ${project.color} p-6 h-full flex flex-col hover:translate-x-[-4px] hover:translate-y-[-4px] transition-transform`}>
                <h3 className="text-2xl font-black text-black mb-3">
                  {project.title}
                </h3>
                
                <p className="text-sm font-semibold text-black/80 mb-4 flex-grow">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech) => (
                    <span key={tech} className="px-2 py-1 bg-white border-2 border-black text-xs font-bold">
                      {tech}
                    </span>
                  ))}
                </div>
                
                <div className="flex gap-2 mt-auto">
                  {project.demo && (
                    <Button
                      size="sm"
                      className="flex-1 bg-black text-white hover:bg-black border-4 border-black font-bold shadow-[4px_4px_0px_0px_white] hover:shadow-[6px_6px_0px_0px_white] hover:translate-x-[-2px] hover:translate-y-[-2px] transition-all text-xs"
                      onClick={() => window.open(project.demo, '_blank')}
                    >
                      <ExternalLink className="w-3 h-3 mr-1" />
                      Demo
                    </Button>
                  )}
                  <Button
                    size="sm"
                    variant="outline"
                    className={`${project.demo ? 'flex-1' : 'w-full'} bg-white border-4 border-black font-bold shadow-[4px_4px_0px_0px_#000000] hover:shadow-[6px_6px_0px_0px_#000000] hover:translate-x-[-2px] hover:translate-y-[-2px] transition-all text-xs`}
                    onClick={() => window.open(project.github, '_blank')}
                  >
                    <Github className="w-3 h-3 mr-1" />
                    Code
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ delay: 0.6 }}
          className="mt-12 text-center"
        >
          <Button
            size="lg"
            className="bg-accent text-black border-4 border-black font-bold shadow-[6px_6px_0px_0px_#000000] hover:shadow-[8px_8px_0px_0px_#000000] hover:translate-x-[-2px] hover:translate-y-[-2px] transition-all"
            onClick={() => window.open('https://github.com/suryatejabatchu08', '_blank')}
          >
            <Github className="w-5 h-5 mr-2" />
            View More on GitHub
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
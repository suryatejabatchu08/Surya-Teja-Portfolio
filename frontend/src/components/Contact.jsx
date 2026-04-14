import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { Mail, Phone, MapPin, Github, Linkedin, Send } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { toast } from 'sonner';

export const Contact = () => {
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    toast.success('Message sent! I\'ll get back to you soon.');
    setFormData({ name: '', email: '', message: '' });
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const contactInfo = [
    {
      icon: Mail,
      title: 'Email',
      value: 'suryateja566023145@gmail.com',
      link: 'mailto:suryateja566023145@gmail.com',
      color: 'bg-primary'
    },
    {
      icon: Phone,
      title: 'Phone',
      value: '+91 7842344233',
      link: 'tel:+917842344233',
      color: 'bg-accent'
    },
    {
      icon: MapPin,
      title: 'Location',
      value: 'Bhadrachalam, Telangana',
      link: null,
      color: 'bg-secondary'
    }
  ];

  const socialLinks = [
    {
      icon: Github,
      name: 'GitHub',
      url: 'https://github.com/suryatejabatchu08'
    },
    {
      icon: Linkedin,
      name: 'LinkedIn',
      url: 'https://linkedin.com/in/surya-teja-batchu'
    },
    {
      icon: Mail,
      name: 'Email',
      url: 'mailto:suryateja566023145@gmail.com'
    }
  ];

  return (
    <section id="contact" ref={ref} className="py-16 sm:py-20 px-4 sm:px-6">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12 sm:mb-16"
        >
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black text-foreground mb-4">
            Get In <span className="text-brutal-primary">Touch 🕸️</span>
          </h2>
          <div className="w-32 h-2 bg-primary mx-auto border-2 border-black" />
        </motion.div>

        {/* Contact illustration */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
          transition={{ duration: 0.5 }}
          className="mb-12 text-center"
        >
          <div className="brutal-card bg-white p-8 max-w-sm mx-auto">
            <img 
              src="https://static.prod-images.emergentagent.com/jobs/0499a619-ccd5-4248-a49d-04094e457b94/images/e685b37f421d0ec1510113c7d7ceecbee0438d9213a198580a68085bae780ada.png"
              alt="Spiderman contact illustration"
              className="w-full h-auto"
            />
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="space-y-6"
          >
            {contactInfo.map((info, index) => {
              const Icon = info.icon;
              const content = (
                <div className={`brutal-card ${info.color} p-6 hover:translate-x-[-4px] hover:translate-y-[-4px] transition-transform cursor-pointer`}>
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-black">
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-black/80">{info.title}</p>
                      <p className="text-base font-black text-black break-words">{info.value}</p>
                    </div>
                  </div>
                </div>
              );

              return info.link ? (
                <a key={info.title} href={info.link} target="_blank" rel="noopener noreferrer">
                  {content}
                </a>
              ) : (
                <div key={info.title}>{content}</div>
              );
            })}

            {/* Social Links */}
            <div className="brutal-card bg-white p-6">
              <h3 className="text-xl font-black text-foreground mb-4">Connect With Me</h3>
              <div className="flex gap-4">
                {socialLinks.map((social) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={social.name}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-4 bg-black border-4 border-black shadow-[4px_4px_0px_0px_#FFD600] hover:shadow-[6px_6px_0px_0px_#FFD600] hover:translate-x-[-2px] hover:translate-y-[-2px] transition-all"
                    >
                      <Icon className="w-6 h-6 text-white" />
                    </a>
                  );
                })}
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <div className="brutal-card bg-white p-8">
              <h3 className="text-2xl font-black text-foreground mb-6">
                Send Message
              </h3>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="text-sm font-bold text-foreground mb-2 block">
                    Your Name
                  </label>
                  <Input
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="John Doe"
                    required
                    className="border-4 border-black font-semibold focus:shadow-[4px_4px_0px_0px_#000000]"
                  />
                </div>
                
                <div>
                  <label htmlFor="email" className="text-sm font-bold text-foreground mb-2 block">
                    Your Email
                  </label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="john@example.com"
                    required
                    className="border-4 border-black font-semibold focus:shadow-[4px_4px_0px_0px_#000000]"
                  />
                </div>
                
                <div>
                  <label htmlFor="message" className="text-sm font-bold text-foreground mb-2 block">
                    Your Message
                  </label>
                  <Textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Your message here..."
                    required
                    rows={5}
                    className="border-4 border-black font-semibold resize-none focus:shadow-[4px_4px_0px_0px_#000000]"
                  />
                </div>
                
                <Button
                  type="submit"
                  size="lg"
                  className="w-full bg-primary text-black border-4 border-black font-bold shadow-[6px_6px_0px_0px_#000000] hover:shadow-[8px_8px_0px_0px_#000000] hover:translate-x-[-2px] hover:translate-y-[-2px] transition-all"
                >
                  <Send className="w-4 h-4 mr-2" />
                  Send Message
                </Button>
              </form>
            </div>
          </motion.div>
        </div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ delay: 0.8 }}
          className="mt-16 text-center border-4 border-black p-6"
          style={{ backgroundColor: '#000000', boxShadow: '6px 6px 0px 0px #000000' }}
        >
          <p className="font-bold text-sm sm:text-base" style={{ color: '#FFFFFF' }}>
            © {new Date().getFullYear()} Surya Teja Batchu. All rights reserved.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
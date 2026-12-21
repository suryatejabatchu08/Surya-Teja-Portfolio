import React from 'react';
import { ArrowDown, Github, Linkedin } from 'lucide-react';
import { github, linkedin } from './portfolio';

export default function Hero() {
  return (
    <section id="hero">
      <div className="intro">
        <p className="availability">Open to internships & full-time roles</p>
        <h1>Surya Teja<br/><span>Batchu.</span></h1>
        <p className="role">Software & AI Engineer</p>
        <p className="bio">I’m a final-year CS student at SRM University AP, India. I build AI tools and real-time apps, including BondBox, a virtual study room that won first place among 220+ teams.</p>
        <div className="actions">
          <a className="button" href="#projects">View projects <ArrowDown/></a>
          <a className="button social" href={github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><Github/></a>
          <a className="button social" href={linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><Linkedin/></a>
        </div>
      </div>
      <div className="armor" aria-hidden="true">
        <img src="/armor.svg" width="550" height="570" alt=""/>
        <span className="reactor" />
      </div>
    </section>
  );
}

import React, { useState } from 'react';
import { ArrowUp, ArrowUpRight, Check, Copy } from 'lucide-react';
import { email, github, linkedin } from './portfolio';

export default function Contact() {
  const [status, setStatus] = useState('');
  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setStatus('Email copied');
    } catch {
      setStatus('Select the address to copy it manually.');
    }
  }

  return (
    <footer id="contact">
      <div className="wrap">
        <div className="contact-heading">
          <h2>Get in touch</h2>
          <img src="/flight.svg" width="230" height="96" alt=""/>
        </div>
        <p>Tell me what you’re building. I’ll bring the tools.</p>
        <div className="address">
          <a href={'mailto:' + email}>{email}</a>
          <button onClick={copy} aria-label="Copy email address">
            {status === 'Email copied' ? <Check/> : <Copy/>}
          </button>
        </div>
        <div role="status">{status}</div>
        <div className="foot">
          <span>© Surya Teja Batchu</span>
          <a href={github} target="_blank" rel="noopener noreferrer">GitHub <ArrowUpRight/></a>
          <a href={linkedin} target="_blank" rel="noopener noreferrer">LinkedIn <ArrowUpRight/></a>
          <a href="#hero">Back to top <ArrowUp/></a>
        </div>
      </div>
    </footer>
  );
}

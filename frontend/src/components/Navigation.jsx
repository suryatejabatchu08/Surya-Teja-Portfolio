import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import Soundtrack from './Soundtrack';

const links = ['About', 'Projects', 'Experience', 'Achievements'];

function useCurrentSection(header) {
  const [current, setCurrent] = useState('hero');

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll('main > section, footer#contact'));
    const update = () => {
      const top = header.current.offsetHeight + Math.min(100, window.innerHeight * 0.15);
      const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      const visible = sections.filter(section => section.getBoundingClientRect().top <= top);
      // On tall displays the last links can share the same scroll position.
      const target = sections.find(section => '#' + section.id === window.location.hash);
      if (atEnd && target && target.getBoundingClientRect().top >= header.current.offsetHeight - 2) {
        setCurrent(target.id);
      } else {
        setCurrent(atEnd ? 'contact' : visible.at(-1)?.id || 'hero');
      }
    };
    const observer = new ResizeObserver(update);
    sections.forEach(section => observer.observe(section));
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    window.addEventListener('hashchange', update);
    update();
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
      window.removeEventListener('hashchange', update);
    };
  }, [header]);

  return id => current === id ? 'location' : undefined;
}

export default function Navigation() {
  const [open, setOpen] = useState(false);
  const toggle = useRef(null);
  const header = useRef(null);
  const current = useCurrentSection(header);

  return (
    <header ref={header} onKeyDown={event => {
      if (event.key === 'Escape' && open) {
        setOpen(false);
        toggle.current.focus();
      }
    }} onBlur={event => {
      if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
    }}>
      <div className="wrap bar" onClick={event => {
        if (event.target.closest('a')) setOpen(false);
      }}>
        <a className="brand" href="#hero" aria-current={current('hero')} aria-label="Surya Teja Batchu, home">
          <img src="/mark.svg" alt="" width="36" height="36"/><span>STB</span>
        </a>
        <button className="menu" aria-label={open ? 'Close menu' : 'Open menu'}
          ref={toggle} aria-expanded={open} aria-controls="navigation"
          onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button>
        <nav id="navigation" className={open ? 'open' : ''}>
          {links.map(label => {
            const id = label.toLowerCase();
            return <a href={'#' + id} key={id} aria-current={current(id)}>{label}</a>;
          })}
        </nav>
        <div className="header-actions">
          <Soundtrack onOpen={() => setOpen(false)}/>
          <a className="button outline" href="#contact" aria-current={current('contact')}>
            Get in touch <ArrowUpRight/>
          </a>
        </div>
      </div>
      <div className="scroll-energy" aria-hidden="true" />
    </header>
  );
}

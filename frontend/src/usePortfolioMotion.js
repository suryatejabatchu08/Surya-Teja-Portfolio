import { useLayoutEffect } from 'react';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

function startMotion() {
  // Share one frame clock. Lenis uses milliseconds and GSAP uses seconds.
  const lenis = new Lenis({ lerp: 0.13, anchors: { lerp: 0.14 } });
  const tick = seconds => lenis.raf(seconds * 1000);
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add(tick);

  const entrance = { ease: 'power3.out', clearProps: 'opacity,transform' };
  if (!window.location.hash && window.scrollY === 0) {
    gsap.timeline({ defaults: entrance })
      .from('.intro > *', { y: 16, opacity: 0, stagger: 0.055, duration: 0.46 })
      .from('.armor', { scale: 0.94, rotation: 2, opacity: 0, duration: 0.55 }, 0.08);
  }

  const header = document.querySelector('header');
  function reveal(trigger, animation) {
    // Wait for a visible strip of content, including below the sticky header.
    ScrollTrigger.create({
      trigger,
      animation,
      start: 'clamp(top 87%)',
      end: () => 'clamp(bottom top+=' + (header.offsetHeight + window.innerHeight * 0.1) + ')',
      toggleActions: 'play complete play complete'
    });

    // Reset offscreen so reversing direction midway never flashes the content.
    ScrollTrigger.create({
      trigger,
      start: 'top bottom',
      end: 'bottom top',
      onLeave: () => animation.pause(0),
      onLeaveBack: () => animation.pause(0)
    });
  }

  const panels = [
    '.chapter > h2', '.section-title', '.spread > *', '.job',
    '.project-copy', '.coding', '.contact-heading', '.address'
  ];
  gsap.utils.toArray(panels.join(', ')).forEach(panel => {
    reveal(panel, gsap.fromTo(panel, { y: 24, opacity: 0.25 }, {
      y: 0, opacity: 1, duration: 0.68, ease: 'power2.out', paused: true
    }));
  });

  // Keep the SVG layout transforms intact while revealing the workflow.
  document.querySelectorAll('.drawing').forEach(figure => {
    reveal(figure, gsap.fromTo(figure.children, { opacity: 0.15 }, {
      opacity: 1, duration: 0.45, stagger: 0.09, paused: true
    }));
  });

  const details = document.querySelectorAll('#projects details');
  function onToggle() {
    lenis.resize();
    ScrollTrigger.refresh();
  }
  details.forEach(item => item.addEventListener('toggle', onToggle));

  return () => {
    details.forEach(item => item.removeEventListener('toggle', onToggle));
    gsap.ticker.remove(tick);
    lenis.destroy();
  };
}

export default function usePortfolioMotion() {
  useLayoutEffect(() => {
    const media = gsap.matchMedia();
    media.add('(prefers-reduced-motion: no-preference)', startMotion);
    return () => media.revert();
  }, []);
}

import { useLayoutEffect } from 'react';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

function startMotion() {
  // Share one frame clock. Lenis uses milliseconds and GSAP uses seconds.
  const lenis = new Lenis({ lerp: 0.13 });
  const tick = seconds => lenis.raf(seconds * 1000);
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add(tick);

  const entrance = { ease: 'power3.out', clearProps: 'opacity,transform' };
  if (!window.location.hash && window.scrollY === 0) {
    gsap.timeline()
      .from('.availability', { ...entrance, y: 12, opacity: 0, duration: 0.35 })
      .from('.intro h1', {
        ...entrance, scale: 0.82, rotation: -6, opacity: 0, duration: 0.5, ease: 'back.out(1.8)'
      }, 0.06)
      .from('.role, .bio, .actions', { ...entrance, y: 16, opacity: 0, stagger: 0.055, duration: 0.46 }, 0.16)
      .from('.armor', { ...entrance, scale: 0.94, rotation: 2, opacity: 0, duration: 0.55 }, 0.08)
      .fromTo('.reactor', { xPercent: -50, yPercent: -50, scale: 0.4, opacity: 0 }, {
        scale: 1.15, opacity: 1, duration: 0.28, ease: 'power2.in'
      }, 0.48)
      .to('.reactor', { scale: 0.86, opacity: 0.38, duration: 0.65, ease: 'power3.out' });
  }

  gsap.fromTo('.scroll-energy', { scaleX: 0 }, {
    scaleX: 1, ease: 'none',
    scrollTrigger: { start: 0, end: 'max', scrub: true }
  });

  const header = document.querySelector('header');
  const reveals = new Map();
  let destination = null;
  function reveal(trigger, animation) {
    // Wait for a visible strip of content, including below the sticky header.
    const visibility = ScrollTrigger.create({
      trigger,
      animation,
      start: 'clamp(top 87%)',
      end: () => 'clamp(bottom top+=' + (header.offsetHeight + window.innerHeight * 0.1) + ')',
      toggleActions: 'play complete play complete',
      onToggle: self => {
        if (self.isActive && destination?.contains(trigger)) animation.pause(0);
      }
    });
    reveals.set(trigger, { animation, visibility });

    // Reset offscreen so reversing direction midway never flashes the content.
    ScrollTrigger.create({
      trigger,
      start: 'top bottom',
      end: 'bottom top',
      onLeave: () => animation.pause(0),
      onLeaveBack: () => animation.pause(0)
    });
  }

  gsap.utils.toArray('.chapter > h2, .section-title, .contact-heading').forEach(title => {
    reveal(title, gsap.fromTo(title, { x: -20, opacity: 0.25 }, {
      x: 0, opacity: 1, duration: 0.55, ease: 'back.out(1.15)', paused: true
    }));
  });

  const panels = ['.spread > *', '.job', '.project-copy', '.coding', '.address'];
  gsap.utils.toArray(panels.join(', ')).forEach(panel => {
    reveal(panel, gsap.fromTo(panel, { y: 24, opacity: 0.25 }, {
      y: 0, opacity: 1, duration: 0.68, ease: 'power2.out', paused: true
    }));
  });

  // Keep the SVG layout transforms intact while revealing the workflow.
  document.querySelectorAll('.drawing').forEach(figure => {
    const flow = gsap.timeline({ paused: true });
    Array.from(figure.children).forEach((part, index) => {
      const at = index * 0.09;
      if (part.matches('path')) {
        const length = part.getTotalLength();
        flow.fromTo(part, { strokeDasharray: length, strokeDashoffset: length, opacity: 0 }, {
          strokeDashoffset: 0, opacity: 1, duration: 0.36, ease: 'power1.inOut'
        }, at);
      } else {
        flow.fromTo(part, { opacity: 0.15 }, { opacity: 1, duration: 0.45 }, at);
      }
    });
    reveal(figure, flow);
  });

  // Hold only the destination's reveals during a link jump. If the user
  // takes over scrolling, release any visible panels at their current position.
  function releaseDestination(arrived) {
    const section = destination;
    destination = null;
    if (!section) return;
    reveals.forEach(({ animation, visibility }, element) => {
      if (!section.contains(element)) return;
      const rect = element.getBoundingClientRect();
      if (arrived && rect.top < window.innerHeight && rect.bottom > header.offsetHeight) {
        animation.restart();
      } else if (visibility.isActive) {
        animation.play();
      }
    });
  }

  function navigate(event) {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey ||
        event.shiftKey || event.altKey) return;
    const link = event.target.closest('a[href^="#"]:not([target]):not([download])');
    const target = link && document.getElementById(link.hash.slice(1));
    if (!target) return;
    event.preventDefault();
    if (destination) releaseDestination(false);
    lenis.reset();
    destination = target.closest('article') || target;
    lenis.scrollTo(destination, {
      duration: 0.65,
      easing: t => 1 - (1 - t) ** 3,
      userData: { destination },
      onComplete: () => {
        if (window.location.hash !== link.hash) window.history.pushState(null, '', link.hash);
        releaseDestination(true);
        // Preserve keyboard navigation without a second native scroll.
        if (!target.hasAttribute('tabindex')) {
          target.tabIndex = -1;
          target.addEventListener('blur', () => target.removeAttribute('tabindex'), { once: true });
        }
        target.focus({ preventScroll: true });
      }
    });
  }
  document.addEventListener('click', navigate);
  lenis.on('scroll', () => {
    if (destination && (lenis.isScrolling === 'native' || lenis.userData.destination !== destination)) {
      releaseDestination(false);
    }
  });

  const details = document.querySelectorAll('#projects details');
  function onToggle() {
    lenis.resize();
    ScrollTrigger.refresh();
  }
  details.forEach(item => item.addEventListener('toggle', onToggle));

  return () => {
    document.removeEventListener('click', navigate);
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

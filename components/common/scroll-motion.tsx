'use client';

import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);

const MOTION_OK = '(prefers-reduced-motion: no-preference)';

// Anything already on screen at load is left alone, so nothing jumps after hydration.
function belowFold(element: Element) {
  return !ScrollTrigger.isInViewport(element, 0);
}

function find(name: string) {
  const element = document.querySelector<HTMLElement>(
    `[data-motion="${name}"]`,
  );
  return element && belowFold(element) ? element : null;
}

function onEnter(trigger: Element, start = 'top 80%') {
  return { trigger, start, once: true };
}

// A project taller than the window scrolls to its end, then holds there while
// the next one slides over it.
function stackProjects() {
  const projects = gsap.utils.toArray<HTMLElement>('.stacked');

  const place = () => {
    projects.forEach((project) => {
      const top = Math.min(0, window.innerHeight - project.offsetHeight);
      project.style.setProperty('--stack-top', `${top}px`);
    });
  };

  const observer = new ResizeObserver(place);
  projects.forEach((project) => observer.observe(project));
  window.addEventListener('resize', place);

  return () => {
    observer.disconnect();
    window.removeEventListener('resize', place);
    projects.forEach((project) =>
      project.style.removeProperty('--stack-top'),
    );
  };
}

// Each project name arrives in its own way.
function animateName(name: string, from: gsap.TweenVars) {
  const heading = find(name);
  if (!heading) return;

  const { chars } = SplitText.create(heading, { type: 'chars' });
  gsap.from(chars, { ...from, scrollTrigger: onEnter(heading, 'top 82%') });
}

function animateNames() {
  animateName('name-rise', {
    yPercent: 125,
    rotate: 9,
    duration: 1,
    ease: 'power4.out',
    stagger: 0.07,
  });
  animateName('name-slide', {
    xPercent: 60,
    opacity: 0,
    duration: 0.8,
    ease: 'power3.out',
    stagger: 0.05,
  });
  animateName('name-grow', {
    scale: 0.08,
    transformOrigin: '50% 82%',
    duration: 0.9,
    ease: 'back.out(1.5)',
    stagger: 0.06,
  });
}

const countFormat = new Intl.NumberFormat('en-US');

// Counts `element` up to `target`. Returns a function that puts the real number back.
function countUp(element: HTMLElement, target: number, vars: gsap.TweenVars) {
  const counter = { value: 0 };
  const show = (value: number) => {
    element.textContent = countFormat.format(Math.round(value));
  };

  gsap.to(counter, {
    ...vars,
    value: target,
    onStart: () => show(0),
    onUpdate: () => show(counter.value),
  });

  return () => show(target);
}

// One stroke per student, with the number keeping up.
function drawTally() {
  const tally = find('tally');
  const count = document.querySelector<HTMLElement>(
    '[data-motion="tally-count"]',
  );
  if (!tally || !count) return;

  const strokes = tally.querySelectorAll('path');
  gsap.from(strokes, {
    strokeDashoffset: 1.1,
    duration: 0.16,
    ease: 'none',
    stagger: 0.04,
    scrollTrigger: onEnter(tally),
  });

  return countUp(count, strokes.length, {
    duration: strokes.length * 0.04 + 0.12,
    ease: 'none',
    scrollTrigger: onEnter(tally),
  });
}

function countContributions() {
  const total = find('count');
  const target = Number(total?.dataset.count);
  if (!total || !Number.isFinite(target) || target <= 0) return;

  return countUp(total, target, {
    duration: 1.8,
    ease: 'power2.out',
    scrollTrigger: onEnter(total, 'top 85%'),
  });
}

function revealScreenshots() {
  gsap.utils
    .toArray<HTMLElement>('[data-motion="shot"]')
    .filter(belowFold)
    .forEach((shot) => {
      gsap.fromTo(
        shot,
        { clipPath: 'inset(0% 0% 100% 0%)' },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          duration: 1.2,
          ease: 'power3.inOut',
          clearProps: 'clipPath',
          scrollTrigger: onEnter(shot, 'top 78%'),
        },
      );
    });

  const front = find('shot-front');
  if (front) {
    gsap.from(front, {
      y: 110,
      ease: 'none',
      scrollTrigger: {
        trigger: front,
        start: 'top bottom',
        end: 'bottom bottom',
        scrub: 0.6,
      },
    });
  }

  const screen = find('screen');
  if (screen) {
    gsap.from(screen.children, {
      yPercent: 24,
      scale: 1.12,
      ease: 'none',
      scrollTrigger: {
        trigger: screen,
        start: 'top bottom',
        end: 'top 35%',
        scrub: 0.6,
      },
    });
  }
}

// Fills the year in week by week.
function fillHeatmap() {
  const heat = find('heat');
  if (!heat) return;

  gsap.from(heat.children, {
    scale: 0,
    duration: 0.4,
    ease: 'back.out(2)',
    stagger: (index: number) =>
      Math.floor(index / 7) * 0.028 + (index % 7) * 0.02,
    scrollTrigger: onEnter(heat, 'top 88%'),
  });
}

// The line is drawn, the words drop onto it, then the marker picks out the city.
function drawHire() {
  const hire = find('hire');
  if (!hire) return;

  const [base, ...branches] = hire.querySelectorAll('path');
  const words = [...hire.querySelectorAll<HTMLElement>('.diagram-word')];
  const city = words[words.length - 1];
  const mark = (isMarked: boolean) =>
    city.classList.toggle('is-marked', isMarked);

  // GSAP moves these, so the CSS transitions meant for the hero stay out of it.
  gsap.set([base, ...branches], { transition: 'none' });
  gsap.set(words, {
    transition: 'background-size 0.5s cubic-bezier(0.6, 0, 0.2, 1), color 0.25s',
  });
  mark(false);

  gsap
    .timeline({ scrollTrigger: onEnter(hire, 'top 65%') })
    .from(base, { strokeDashoffset: 1.05, duration: 0.9, ease: 'power2.inOut' })
    .from(
      words.slice(0, 3),
      { yPercent: -120, opacity: 0, duration: 0.6, ease: 'power3.in', stagger: 0.28 },
      0.5,
    )
    .from(
      branches.slice(0, 2),
      { strokeDashoffset: 1.05, duration: 0.4, stagger: 0.28 },
      1.1,
    )
    .from(
      branches[2],
      { strokeDashoffset: 1.05, duration: 0.8, ease: 'power2.inOut' },
      1.8,
    )
    .from(words.slice(3), { opacity: 0, duration: 0.35, stagger: 0.3 }, 2.1)
    .call(() => mark(true), undefined, 2.9);

  return () => mark(true);
}

export default function ScrollMotion() {
  useGSAP(() => {
    const mm = gsap.matchMedia();

    mm.add(MOTION_OK, () => {
      const cleanups = [
        stackProjects(),
        drawTally(),
        countContributions(),
        drawHire(),
      ];
      animateNames();
      revealScreenshots();
      fillHeatmap();

      // Late fonts change the heights the triggers were measured with.
      document.fonts.ready.then(() => ScrollTrigger.refresh());

      return () => cleanups.forEach((cleanup) => cleanup?.());
    });
  });

  return null;
}

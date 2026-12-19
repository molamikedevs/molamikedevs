'use client';

import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);

const MOTION_OK = '(prefers-reduced-motion: no-preference)';
const WIDE = '(prefers-reduced-motion: no-preference) and (min-width: 40rem)';
const NARROW =
  '(prefers-reduced-motion: no-preference) and (max-width: 39.99rem)';
const EASE = 'power4.out';

// Anything already on screen at load is left alone, so nothing jumps after hydration.
function belowFold(element: Element) {
  return !ScrollTrigger.isInViewport(element, 0);
}

function onEnter(trigger: Element, start = 'top 80%') {
  return { trigger, start, once: true };
}

function activateRings() {
  gsap.utils.toArray<HTMLElement>('[data-motion="ring"]').forEach((ring) => {
    ScrollTrigger.create({
      trigger: ring,
      start: 'top 65%',
      toggleClass: { targets: ring, className: 'is-active' },
    });
  });
}

function fillSpine() {
  const line = document.querySelector('[data-motion="line"]');
  if (!line) return;

  gsap.fromTo(
    '[data-motion="spine"]',
    { scaleY: 0 },
    {
      scaleY: 1,
      ease: 'none',
      scrollTrigger: {
        trigger: line,
        start: 'top 65%',
        end: 'bottom 65%',
        scrub: true,
      },
    },
  );
}

function riseHeadings() {
  gsap.utils
    .toArray<HTMLElement>('[data-motion="words"]')
    .filter(belowFold)
    .forEach((heading) => {
      SplitText.create(heading, {
        type: 'lines, words',
        mask: 'lines',
        autoSplit: true,
        onSplit: (self) =>
          gsap.from(self.words, {
            yPercent: 110,
            duration: 1,
            ease: EASE,
            stagger: 0.05,
            scrollTrigger: onEnter(heading, 'top 85%'),
          }),
      });
    });
}

function animateProjects() {
  gsap.utils
    .toArray<HTMLElement>('[data-motion="project"]')
    .filter(belowFold)
    .forEach((project) => {
      const branch = project.querySelector('[data-motion="branch"]');
      const details = project.querySelector('[data-motion="details"]');
      const shot = project.querySelector('[data-motion="shot"]');

      const tl = gsap.timeline({
        defaults: { ease: EASE },
        scrollTrigger: onEnter(project, 'top 70%'),
      });

      if (branch)
        tl.from(branch, { scaleX: 0, duration: 0.6, ease: 'power2.out' });
      if (details) {
        tl.from(
          details.children,
          { y: 30, opacity: 0, duration: 0.8, stagger: 0.08 },
          0.2,
        );
      }
      tl.from(
        project.querySelectorAll('[data-motion="chip"]'),
        {
          scale: 0.6,
          opacity: 0,
          duration: 0.5,
          stagger: 0.04,
          ease: 'back.out(2)',
        },
        0.55,
      );

      if (shot) {
        gsap.fromTo(
          shot,
          { scale: 1.15 },
          {
            scale: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: shot,
              start: 'top bottom',
              end: 'center 55%',
              scrub: true,
            },
          },
        );
      }
    });
}

function drawStops(axis: 'scaleX' | 'scaleY') {
  gsap.utils
    .toArray<HTMLElement>('[data-motion="project"]')
    .filter(belowFold)
    .forEach((project) => {
      const line = project.querySelector('[data-motion="stops-line"]');
      const stops = project.querySelectorAll('[data-motion="stop"]');
      if (!line) return;

      gsap
        .timeline({ scrollTrigger: onEnter(line, 'top 85%') })
        .from(line, {
          [axis]: 0,
          transformOrigin: axis === 'scaleX' ? '0% 50%' : '50% 0%',
          duration: 1.1,
          ease: 'power2.inOut',
        })
        .from(
          stops,
          { scale: 0, duration: 0.45, stagger: 0.14, ease: 'back.out(2.5)' },
          0.15,
        );
    });
}

function drawNetwork() {
  gsap.utils
    .toArray<HTMLElement>('[data-motion="track-line"]')
    .filter(belowFold)
    .forEach((line) => {
      gsap.from(line.querySelectorAll('[data-motion="track"]'), {
        scaleX: 0,
        duration: 0.5,
        ease: 'power2.out',
        stagger: 0.07,
        scrollTrigger: onEnter(line, 'top 85%'),
      });
    });
}

const countFormat = new Intl.NumberFormat('en-US');

function countUp() {
  const total = document.querySelector<HTMLElement>('[data-motion="count"]');
  const target = Number(total?.dataset.count);
  if (!total || !Number.isFinite(target) || target <= 0 || !belowFold(total))
    return;

  const counter = { value: 0 };
  const show = (value: number) => {
    total.textContent = countFormat.format(Math.round(value));
  };

  gsap.to(counter, {
    value: target,
    duration: 1.6,
    ease: 'power2.out',
    scrollTrigger: onEnter(total, 'top 85%'),
    onStart: () => show(0),
    onUpdate: () => show(counter.value),
  });

  // Puts the real number back when the animation is cleaned up.
  return () => show(target);
}

function rippleHeatmap() {
  const heat = document.querySelector('[data-motion="heat"]');
  if (!heat || !belowFold(heat)) return;

  gsap.from(heat.children, {
    scale: 0,
    opacity: 0,
    duration: 0.45,
    ease: 'back.out(2)',
    stagger: { each: 0.003, grid: 'auto', from: 'start', axis: 'x' },
    scrollTrigger: onEnter(heat, 'top 85%'),
  });
}

function arriveBubbles() {
  const bubbles = gsap.utils
    .toArray<HTMLElement>('[data-motion="bubble"]')
    .filter(belowFold);
  if (!bubbles.length) return;

  gsap.from(bubbles, {
    y: 16,
    opacity: 0,
    duration: 0.6,
    ease: EASE,
    stagger: 0.6,
    scrollTrigger: onEnter(bubbles[0], 'top 85%'),
  });
}

function riseEmail() {
  const email = document.querySelector('[data-motion="email"]');
  if (!email || !belowFold(email)) return;

  gsap.from(email, {
    yPercent: 40,
    opacity: 0,
    duration: 1,
    ease: EASE,
    scrollTrigger: onEnter(email, 'top 90%'),
  });
}

export default function ScrollMotion() {
  useGSAP(() => {
    activateRings();

    const mm = gsap.matchMedia();

    mm.add(MOTION_OK, () => {
      fillSpine();
      riseHeadings();
      animateProjects();
      drawNetwork();
      const restoreCount = countUp();
      rippleHeatmap();
      arriveBubbles();
      riseEmail();

      return restoreCount;
    });

    mm.add(WIDE, () => drawStops('scaleX'));
    mm.add(NARROW, () => drawStops('scaleY'));
  });

  return null;
}

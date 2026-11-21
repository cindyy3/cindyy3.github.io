'use client';

import { useEffect, useRef } from 'react';
import { handwriting, site } from '@/data/content';
import Handwritten from './Handwritten';
import { CurvyArrow, Squiggle, Star } from './Doodles';

// Draws an SVG's paths in, like a pen, after a delay (in seconds).
function useDrawIn(delay: number, duration: number) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    ref.current?.querySelectorAll('path').forEach((p) => {
      const len = p.getTotalLength();
      p.style.strokeDasharray = `${len}`;
      p.style.strokeDashoffset = `${len}`;
      p.style.transition = `stroke-dashoffset ${duration}s ease ${delay}s`;
      requestAnimationFrame(() => requestAnimationFrame(() => (p.style.strokeDashoffset = '0')));
    });
  }, [delay, duration]);
  return ref;
}

export default function Hero() {
  const squig = useDrawIn(1.1, 0.7);
  const star1 = useDrawIn(1.6, 0.6);
  const star2 = useDrawIn(1.9, 0.5);
  const arrow = useDrawIn(2.6, 0.8);
  return (
    <section className="wrap hero" id="top">
      <span ref={star1} className="star1">
        <Star />
      </span>
      <span ref={star2} className="star2">
        <Star />
      </span>
      <p className="hi">
        <Handwritten src={handwriting.hi} text="what's up! i'm" />
      </p>
      <h1>{site.name}</h1>
      <span ref={squig} className="squig">
        <Squiggle />
      </span>
      <p className="cs">
        <span>{site.school}</span>
      </p>
      {site.intro && <p className="intro">{site.intro}</p>}
      <div className="nudge" aria-hidden="true">
        <span>
          <Handwritten src={handwriting.nudge} text="see my stuff down here" />
        </span>
        <span ref={arrow} className="arrow">
          <CurvyArrow />
        </span>
      </div>
    </section>
  );
}

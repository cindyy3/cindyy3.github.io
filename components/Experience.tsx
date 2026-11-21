'use client';

import { useEffect, useRef, useState } from 'react';
import { experience } from '@/data/content';

const tilt = (i: number, s = 1) => [-1.5, 1.2, -0.8, 1, -1.2, 0.9, -0.6][i % 7] * s;

export default function Experience() {
  const listRef = useRef<HTMLOListElement>(null);
  const [filled, setFilled] = useState(0);

  // Fill in each timeline dot once its card scrolls past the middle of the screen.
  useEffect(() => {
    const update = () => {
      const items = listRef.current?.children;
      if (!items) return;
      let n = 0;
      for (const li of Array.from(items)) {
        if (li.getBoundingClientRect().top + 40 < window.innerHeight * 0.6) n++;
      }
      setFilled(n);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  return (
    <section className="wrap block" id="experience">
      <div className="head">
        <h2>where i&apos;ve been</h2>
        <p>Internships and extracurriculars</p>
      </div>
      <ol className="xps" ref={listRef}>
        {experience.map((x, i) => (
          <li key={x.org} className={`xp${i < filled ? ' on' : ''}`}>
            <span className="dot" aria-hidden="true" />
            <div className="card hb" style={{ ['--r' as string]: `${tilt(i, 0.5)}deg` }}>
              <span className="tape" style={{ left: 28, ['--tr' as string]: `${-tilt(i, 2)}deg` }} />
              <div className="xp-top">
                <h3>{x.org}</h3>
                <span className="when">{x.dates}</span>
              </div>
              <p className="role">{x.role}</p>
              <p className="line">{x.line}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

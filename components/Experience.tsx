'use client';

import { useEffect, useRef, useState } from 'react';
import { experience, handwriting } from '@/data/content';
import Handwritten from './Handwritten';

const VISIBLE = 3; // how many cards show at once

export default function Experience() {
  const boxRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLOListElement>(null);
  const [height, setHeight] = useState<number | undefined>(undefined);
  const [filled, setFilled] = useState(1);
  const [atEnd, setAtEnd] = useState(false);

  // Size the box to fit the first 3 cards.
  useEffect(() => {
    const measure = () => {
      const items = listRef.current?.children;
      if (!items || items.length <= VISIBLE) return setHeight(undefined);
      const third = items[VISIBLE - 1] as HTMLElement;
      setHeight(third.offsetTop + third.offsetHeight + 30);
    };
    measure();
    document.fonts?.ready.then(measure);
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, []);

  // Fill in each dot once its card has scrolled into the box.
  useEffect(() => {
    const box = boxRef.current;
    if (!box) return;
    const update = () => {
      const items = Array.from(listRef.current?.children ?? []) as HTMLElement[];
      const line = box.scrollTop + box.clientHeight * 0.55;
      const end = box.scrollTop + box.clientHeight >= box.scrollHeight - 4;
      const n = end ? items.length : items.filter((li) => li.offsetTop + 30 <= line).length;
      setFilled(n);
      setAtEnd(end);
      // Solid pink line runs from the top down to the last filled dot.
      const last = items[n - 1];
      const list = listRef.current;
      const fillH = end && list ? list.offsetHeight - 24 : last ? last.offsetTop + 13 : 0;
      list?.style.setProperty('--fill-h', `${fillH}px`);
    };
    update();
    box.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      box.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [height]);

  const scrolls = height !== undefined;

  return (
    <section className="wrap block" id="experience">
      <div className="head">
        <h2>
          <Handwritten src={handwriting.experience} text="experiences" />
        </h2>
        <p>Internships and extracurriculars</p>
      </div>
      <div
        ref={boxRef}
        className={`xp-box${scrolls ? ' scrolls' : ''}${atEnd ? ' at-end' : ''}`}
        style={{ maxHeight: height }}
        tabIndex={scrolls ? 0 : undefined}
        role={scrolls ? 'region' : undefined}
        aria-label={scrolls ? 'Experience, scrollable' : undefined}
      >
        <ol className="xps" ref={listRef}>
          {experience.map((x, i) => (
            <li key={x.org} className={`xp${i < filled ? ' on' : ''}`}>
              <span className="dot" aria-hidden="true" />
              <div className="card">
                <div className="xp-top">
                  <h3>
                    {x.url ? (
                      <a className="org-link" href={x.url} target="_blank" rel="noopener noreferrer">
                        {x.org}
                        <svg className="ext" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M6 3h7v7M13 3L4 12" />
                        </svg>
                      </a>
                    ) : (
                      x.org
                    )}
                  </h3>
                  <span className="when">{x.dates}</span>
                </div>
                <p className="role">{x.role}</p>
                <p className="line">{x.line}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
      {scrolls && (
        <p className={`more${atEnd ? ' gone' : ''}`} aria-hidden="true">
          scroll for more ↓
        </p>
      )}
    </section>
  );
}

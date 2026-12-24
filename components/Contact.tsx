'use client';

import { useEffect, useRef, useState } from 'react';
import { site } from '@/data/content';

// "keep in touch!" footer. A little bird walks along the wire toward your mouse,
// and bobs its head with music notes while it waits.
export default function Contact() {
  const footRef = useRef<HTMLElement>(null);
  const birdRef = useRef<HTMLDivElement>(null);
  const target = useRef<number | null>(null);
  const stopTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const [bx, setBx] = useState(140);
  const [dir, setDir] = useState(1);
  const [moving, setMoving] = useState(false);
  const [dur, setDur] = useState(0.4);
  const [reduce, setReduce] = useState(false);

  useEffect(() => {
    setReduce(window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    return () => clearTimeout(stopTimer.current);
  }, []);

  const onMove = (e: React.MouseEvent<HTMLElement>) => {
    const f = footRef.current;
    if (!f) return;
    const fb = f.getBoundingClientRect();
    const x = Math.max(24, Math.min(fb.width - 110, e.clientX - fb.left - 44));
    if (target.current != null && Math.abs(x - target.current) < 30) return;
    target.current = x;
    const cur = birdRef.current ? birdRef.current.getBoundingClientRect().left - fb.left : bx;
    const d = Math.abs(x - cur);
    if (d < 12) return;
    const t = Math.max(0.4, d / 120);
    setBx(x);
    setDir(x < cur ? -1 : 1);
    setDur(t);
    setMoving(true);
    clearTimeout(stopTimer.current);
    stopTimer.current = setTimeout(() => setMoving(false), t * 1000 + 60);
  };

  return (
    <footer className="footer" ref={footRef} onMouseMove={onMove}>
      <div className="wire" aria-hidden="true" />
      <div
        className="birdwrap"
        aria-hidden="true"
        ref={birdRef}
        style={{ left: bx, transitionDuration: reduce ? '0s' : `${dur}s` }}
      >
        <svg className="bird" viewBox="0 0 60 50" width="88" height="73" overflow="visible" style={{ transform: `scaleX(${dir})` }}>
          <g className={reduce ? '' : moving ? 'walking' : 'idle'}>
            <g className="bbody">
              <path
                d="M3 38 L 10 31 C 14 25, 20 21, 26 18 C 27 11, 34 6, 41 8 C 45 9.5, 48 13, 48.5 16.5 L 56 18.6 L 48.4 20.6 C 47.5 29, 41 37, 31 39.5 C 23 41.5, 15 40, 10 36.5 Z"
                fill="#E0457B"
              />
              <path d="M18 30 C 24 28, 30 29, 35 33" fill="none" stroke="#1E1519" strokeWidth="1.4" strokeLinecap="round" />
              <circle cx="41" cy="14.5" r="1.7" fill="#FBF7F3" />
              <path d="M48.5 16.5 L 56 18.6 L 48.4 20.6 Z" fill="#F7C948" />
            </g>
            <path className="leg l1" d="M27 39 L 26 48" stroke="#E0457B" strokeWidth="1.8" strokeLinecap="round" />
            <path className="leg l2" d="M33 38.5 L 33.5 48" stroke="#E0457B" strokeWidth="1.8" strokeLinecap="round" />
          </g>
        </svg>
        {!moving && !reduce && (
          <>
            <svg className="note n1" viewBox="0 0 16 20" width="14" height="18">
              <path d="M6 15 V3 L14 1 V12" fill="none" stroke="#F7C948" strokeWidth="1.6" strokeLinecap="round" />
              <ellipse cx="4" cy="15.5" rx="3.2" ry="2.4" fill="#F7C948" />
              <ellipse cx="12" cy="12.5" rx="3.2" ry="2.4" fill="#F7C948" />
            </svg>
            <svg className="note n2" viewBox="0 0 12 20" width="11" height="18">
              <path d="M7 15 V2 C 9 5, 12 6, 11 10" fill="none" stroke="#F08AAE" strokeWidth="1.6" strokeLinecap="round" />
              <ellipse cx="5" cy="15.5" rx="3.2" ry="2.4" fill="#F08AAE" />
            </svg>
          </>
        )}
      </div>

      <div className="fcontent">
        <div className="frow">
          <h2>
            keep in touch<span>!</span>
          </h2>
          <div className="fl">
            <a className="ul" href={`mailto:${site.email}`}>{site.email}</a>
            <span>
              <a className="ul" href={site.github} target="_blank" rel="noreferrer">github</a>
              <a className="ul" href={site.linkedin} target="_blank" rel="noreferrer">linkedin</a>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}

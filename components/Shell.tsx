'use client';

import { useEffect, useRef } from 'react';

// Page wrapper: the pink cursor dot and the two background orbs that drift
// toward (pink) and away from (yellow) the mouse.
export default function Shell({ children }: { children: React.ReactNode }) {
  const cur = useRef<HTMLDivElement>(null);
  const orbA = useRef<HTMLDivElement>(null);
  const orbB = useRef<HTMLDivElement>(null);

  // Always open at the very top on load/refresh, even if the browser
  // remembered a scroll spot or the URL ends in #experience etc.
  useEffect(() => {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
    if (location.hash) history.replaceState(null, '', location.pathname + location.search);
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, []);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      const t = e.target as Element | null;
      const hov = !!t?.closest?.('a,button');
      if (cur.current) {
        cur.current.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
        cur.current.classList.toggle('hov', hov);
      }
      const ox = e.clientX - window.innerWidth / 2;
      const oy = e.clientY - window.innerHeight / 2;
      if (orbA.current) orbA.current.style.transform = `translate(${(ox * 0.5).toFixed(1)}px, ${(oy * 0.5).toFixed(1)}px)`;
      if (orbB.current) orbB.current.style.transform = `translate(${(ox * -0.35).toFixed(1)}px, ${(oy * -0.35).toFixed(1)}px)`;
    };
    window.addEventListener('mousemove', onMove);
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  return (
    <div className="root">
      <div aria-hidden="true" className="cur" ref={cur} style={{ transform: 'translate(-100px, -100px)' }} />
      <div aria-hidden="true" className="orb-layer" ref={orbA}>
        <div className="orb a" />
      </div>
      <div aria-hidden="true" className="orb-layer" ref={orbB}>
        <div className="orb b" />
      </div>
      <div className="wrap">{children}</div>
    </div>
  );
}

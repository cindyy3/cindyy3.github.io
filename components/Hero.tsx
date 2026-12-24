'use client';

import { useEffect, useRef, useState } from 'react';
import { site } from '@/data/content';
import { ArrowDownIcon, GitHubIcon, LinkedInIcon, MailIcon } from './Icons';

const NAME = 'Cindy Yang.';
const PERIOD_COLORS = ['#E0457B', '#F2B92F', '#8B7CF0'];
const BURST_COLORS = ['#E0457B', '#F7C948', '#8B7CF0', '#F08AAE'];

const HIT_PAD = 18; // extra hover room above the dot

type Dot = { l: number; t: number; w: number; h: number };

// Finds where the dot of the "i" sits in the loaded font, so the real dot can
// be swapped for a clickable one (the letter becomes a dotless "ı").
function measureIDot(el: HTMLElement): Dot | null {
  const cs = getComputedStyle(el);
  const fs = parseFloat(cs.fontSize);
  const W = Math.ceil(fs * 1.2);
  const H = Math.ceil(fs * 1.6);
  const cv = document.createElement('canvas');
  cv.width = W;
  cv.height = H;
  const ctx = cv.getContext('2d');
  if (!ctx) return null;
  ctx.font = `${cs.fontStyle} ${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
  const mI = ctx.measureText('i');
  const mD = ctx.measureText('\u0131');
  const asc = mI.fontBoundingBoxAscent || fs * 0.95;
  const desc = mI.fontBoundingBoxDescent || fs * 0.25;
  const ox = Math.round(fs * 0.2);
  const by = Math.round(fs * 0.2 + asc);
  ctx.fillStyle = '#000';
  ctx.fillText('i', ox, by);
  const xh = mD.actualBoundingBoxAscent || fs * 0.5;
  const limit = Math.floor(by - xh - fs * 0.02);
  if (limit < 1) return null;
  const data = ctx.getImageData(0, 0, W, limit).data;
  let x0 = W, x1 = -1, y0 = H, y1 = -1;
  for (let y = 0; y < limit; y++) {
    for (let x = 0; x < W; x++) {
      if (data[(y * W + x) * 4 + 3] > 120) {
        if (x < x0) x0 = x;
        if (x > x1) x1 = x;
        if (y < y0) y0 = y;
        if (y > y1) y1 = y;
      }
    }
  }
  if (x1 < 0) return null;
  const lh = parseFloat(cs.lineHeight) || el.getBoundingClientRect().height;
  const base = (lh - (asc + desc)) / 2 + asc;
  return { l: x0 - ox, t: base + (y0 - by), w: x1 - x0 + 1, h: y1 - y0 + 1 };
}

export default function Hero() {
  const iRef = useRef<HTMLSpanElement>(null);
  const [idot, setIdot] = useState<Dot | null>(null);
  const [ik, setIk] = useState<boolean | null>(null); // i-dot bounce, alternates
  const [pc, setPc] = useState(0); // period color
  const [pk, setPk] = useState<boolean | null>(null); // period pop, alternates
  const [bn, setBn] = useState(0); // confetti bursts

  useEffect(() => {
    const run = () => {
      if (!iRef.current) return;
      setIdot(null);
      requestAnimationFrame(() => {
        try {
          if (iRef.current) setIdot(measureIDot(iRef.current));
        } catch {
          /* keep the normal "i" */
        }
      });
    };
    if (document.fonts?.ready) document.fonts.ready.then(() => setTimeout(run, 50));
    else setTimeout(run, 500);
    window.addEventListener('resize', run);
    return () => window.removeEventListener('resize', run);
  }, []);

  const chars = NAME.split('');

  return (
    <section id="top" className="hero">
      <h1 className="name" aria-label={site.name}>
        {chars.map((c, i) => {
          const last = i === chars.length - 1;
          const isI = i === 1;
          let shown = c === ' ' ? '\u00a0' : c;
          if (isI && idot) shown = '\u0131';
          return (
            <span key={i} className="l" aria-hidden="true" style={{ animationDelay: `${i * 70}ms` }}>
              <span
                ref={isI ? iRef : undefined}
                className={'li' + (last ? ' pdot' + (pk === null ? '' : pk ? ' popA' : ' popB') : '')}
                style={last ? { color: PERIOD_COLORS[pc] } : undefined}
                onClick={
                  last
                    ? () => {
                        setPc((p) => (p + 1) % 3);
                        setPk((k) => !k);
                        setBn((n) => n + 1);
                      }
                    : undefined
                }
              >
                {shown}
                {isI && idot && (
                  // The outer span is a fixed hover target that never moves,
                  // so the dot can lift on hover without flickering.
                  <span
                    className="idot"
                    style={{ left: idot.l, top: idot.t - HIT_PAD, width: idot.w, height: idot.h + HIT_PAD }}
                    onClick={() => setIk((k) => !k)}
                  >
                    <span className={'idc' + (ik === null ? '' : ik ? ' ibA' : ' ibB')} style={{ height: idot.h }} />
                  </span>
                )}
                {last &&
                  bn > 0 &&
                  Array.from({ length: 8 }, (_, j) => {
                    const ang = (j / 8) * Math.PI * 2 + 0.3;
                    const r = 46 + (j % 3) * 14;
                    return (
                      <span
                        key={`${bn}-${j}`}
                        className={'bdot ' + (bn % 2 ? 'bA' : 'bB')}
                        style={
                          {
                            background: BURST_COLORS[j % 4],
                            '--dx': `${(Math.cos(ang) * r).toFixed(0)}px`,
                            '--dy': `${(Math.sin(ang) * r).toFixed(0)}px`,
                          } as React.CSSProperties
                        }
                      />
                    );
                  })}
              </span>
            </span>
          );
        })}
      </h1>

      <div className="hero-links">
        <div className="left fu">
          <a className="hl" href={site.github} target="_blank" rel="noreferrer">
            <GitHubIcon />
            <span className="u">github</span>
          </a>
          <a className="hl" href={site.linkedin} target="_blank" rel="noreferrer">
            <LinkedInIcon />
            <span className="u">linkedin</span>
          </a>
          <a className="hl" href={`mailto:${site.email}`}>
            <MailIcon />
            <span className="u">email</span>
          </a>
        </div>
        <a className="hl fu" href="#experience">
          <span className="u">experience</span>
          <ArrowDownIcon />
        </a>
      </div>
    </section>
  );
}

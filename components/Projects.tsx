'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { handwriting, projects, type Project } from '@/data/content';
import Handwritten from './Handwritten';
import { Squiggle } from './Doodles';
import PhotoSlot from './PhotoSlot';

const tilt = (i: number, s = 1) => [-1.5, 1.2, -0.8, 1, -1.2, 0.9, -0.6][i % 7] * s;
const PILLS = [
  ['#F7DCE6', '#7A1740', -2],
  ['#DCE9F6', '#12365C', 1.5],
  ['#F3EBCD', '#4D3D08', -1],
  ['#DCEFE4', '#0F3D2A', 2],
  ['#E6E5F5', '#2D2A66', -1.5],
] as const;
const ids = projects.map((p) => p.id);

export default function Projects() {
  const [openId, setOpenId] = useState<string | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const detailRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);
  const [range, setRange] = useState('');

  // Track which cards are in view so the arrows and "1–3 of 7" stay right.
  useEffect(() => {
    const t = trackRef.current;
    if (!t) return;
    const update = () => {
      const cards = Array.from(t.children) as HTMLElement[];
      const left = t.scrollLeft, right = left + t.clientWidth;
      const shown = cards.map((c, k) => [c, k] as const).filter(([c]) => c.offsetLeft - t.offsetLeft + c.offsetWidth / 2 >= left && c.offsetLeft - t.offsetLeft + c.offsetWidth / 2 <= right);
      if (shown.length) {
        const a = shown[0][1] + 1, b = shown[shown.length - 1][1] + 1;
        setRange(`${a === b ? a : `${a}–${b}`} of ${cards.length}`);
      }
      setAtStart(left <= 4);
      setAtEnd(right >= t.scrollWidth - 4);
    };
    update();
    t.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      t.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [openId]);

  const page = (dir: number) => {
    const t = trackRef.current;
    if (!t) return;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    t.scrollBy({ left: dir * t.clientWidth, behavior: reduce ? 'auto' : 'smooth' });
  };

  const scrollToTop = () => {
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    sectionRef.current?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
  };

  const open = useCallback((id: string) => {
    setOpenId(id);
    if (location.hash !== `#${id}`) history.replaceState(null, '', `#${id}`);
    scrollToTop();
    requestAnimationFrame(() => detailRef.current?.querySelector('button')?.focus({ preventScroll: true }));
  }, []);

  const close = useCallback(() => {
    const was = openId;
    setOpenId(null);
    history.replaceState(null, '', '#projects');
    scrollToTop();
    requestAnimationFrame(() =>
      document.querySelector<HTMLButtonElement>(`.pcard[data-id="${was}"]`)?.focus({ preventScroll: true }),
    );
  }, [openId]);

  // Open a project straight from a link like cindyy3.github.io/#huddle
  useEffect(() => {
    const fromHash = () => {
      const h = location.hash.slice(1);
      if (ids.includes(h)) {
        setOpenId(h);
        requestAnimationFrame(() => sectionRef.current?.scrollIntoView({ block: 'start' }));
      }
    };
    fromHash();
    window.addEventListener('hashchange', fromHash);
    return () => window.removeEventListener('hashchange', fromHash);
  }, []);

  useEffect(() => {
    if (!openId) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && close();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [openId, close]);

  const i = openId ? ids.indexOf(openId) : -1;
  const p: Project | null = i >= 0 ? projects[i] : null;
  const prev = p ? projects[(i + projects.length - 1) % projects.length] : null;
  const next = p ? projects[(i + 1) % projects.length] : null;

  return (
    <section className="wrap block" id="projects" ref={sectionRef}>
      <div className="head">
        <h2>
          <Handwritten src={handwriting.projects} text="projects" />
        </h2>
        <p>Click a card to open it here</p>
        {!p && (
          <div className="parrows">
            <span className="pcount" aria-live="polite">
              {range}
            </span>
            <button type="button" className={`parrow${atStart ? ' off' : ''}`} onClick={() => page(-1)} aria-label="Previous projects">
              ←
            </button>
            <button type="button" className={`parrow${atEnd ? ' off' : ''}`} onClick={() => page(1)} aria-label="More projects">
              →
            </button>
          </div>
        )}
      </div>

      {!p && (
        <div className="ptrack" ref={trackRef}>
          {projects.map((proj, k) => (
            <button
              key={proj.id}
              type="button"
              className="pcard"
              data-id={proj.id}
              onClick={() => open(proj.id)}
              style={{ ['--r' as string]: `${tilt(k)}deg` }}
            >
              <span className="tape" style={{ ['--tr' as string]: `${-tilt(k, 1.5)}deg` }} />
              <PhotoSlot project={proj} label="[project photo]" />
              <span className="ptitle">{proj.title}</span>
              <span className="pshort">{proj.short}</span>
            </button>
          ))}
        </div>
      )}

      {p && prev && next && (
        <div ref={detailRef}>
          <div className="dnav">
            <button type="button" onClick={close}>
              ← all projects
            </button>
            <div className="pn">
              <button type="button" onClick={() => open(prev.id)}>
                ← {prev.title}
              </button>
              <button type="button" onClick={() => open(next.id)}>
                {next.title} →
              </button>
            </div>
          </div>
          <article className="page hb" key={p.id} aria-labelledby="dtitle">
            <span className="tape" style={{ left: 60, width: 110, ['--tr' as string]: '-2deg' }} />
            <span className="tape" style={{ left: 'calc(100% - 170px)', width: 110, ['--tr' as string]: '3deg' }} />
            <figure className="polaroid">
              <div className="frame">
                <PhotoSlot project={p} label="[optional screenshot or photo]" />
              </div>
              <figcaption>{p.caption ?? '[photo caption]'}</figcaption>
            </figure>
            <div className="dtext">
              <p className="dtag">{p.tag}</p>
              <h3 id="dtitle">{p.title}</h3>
              <Squiggle className="squig" />
              <p className="ddesc">{p.description}</p>
              <h4>built with</h4>
              <div className="pills">
                {p.tech.map((t, k) => {
                  const [bg, fg, r] = PILLS[k % PILLS.length];
                  return (
                    <span
                      key={`${t}-${k}`}
                      className="pill"
                      style={{ ['--bg' as string]: bg, ['--fg' as string]: fg, ['--r' as string]: `${r}deg` }}
                    >
                      {t}
                    </span>
                  );
                })}
              </div>
              <div className="dlinks">
                {p.links.map((l) => (
                  <a key={l.label} href={l.href} rel={l.href.startsWith('http') ? 'noopener' : undefined}>
                    {l.label}
                  </a>
                ))}
              </div>
            </div>
          </article>
        </div>
      )}
    </section>
  );
}

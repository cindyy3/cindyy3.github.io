'use client';

import { useEffect, useRef, useState } from 'react';
import { handwriting, skills } from '@/data/content';
import Handwritten from './Handwritten';

const COLORS = [
  ['#F7DCE6', '#7A1740'],
  ['#DCE9F6', '#12365C'],
  ['#F3EBCD', '#4D3D08'],
  ['#DCEFE4', '#0F3D2A'],
  ['#E6E5F5', '#2D2A66'],
  ['#FBE4D8', '#6B2E12'],
];
const SHAPES = ['circle', 'pill', 'blob', 'pill', 'circle', 'pill', 'blob', 'pill'];
const ROT = [-6, 3, -2, 6, -4, 2, -5, 4, -3, 5, -1, 3, -4];

// A sticker you can drag around on computers with a mouse or trackpad.
function Sticker({ label, k, draggable }: { label: string; k: number; draggable: boolean }) {
  const ref = useRef<HTMLSpanElement>(null);
  const start = useRef({ x: 0, y: 0, dx: 0, dy: 0 });
  const [pos, setPos] = useState({ dx: 0, dy: 0 });
  const [dragging, setDragging] = useState(false);
  const [bg, fg] = COLORS[k % COLORS.length];

  const handlers = draggable
    ? {
        onPointerDown: (e: React.PointerEvent) => {
          ref.current?.setPointerCapture(e.pointerId);
          start.current = { x: e.clientX, y: e.clientY, dx: pos.dx, dy: pos.dy };
          setDragging(true);
        },
        onPointerMove: (e: React.PointerEvent) => {
          if (!dragging) return;
          const s = start.current;
          setPos({ dx: s.dx + e.clientX - s.x, dy: s.dy + e.clientY - s.y });
        },
        onPointerUp: () => setDragging(false),
        onPointerCancel: () => setDragging(false),
      }
    : {};

  return (
    <span
      ref={ref}
      className={`stk ${SHAPES[k % SHAPES.length]}${draggable ? ' movable' : ''}${dragging ? ' drag' : ''}`}
      style={{
        ['--bg' as string]: bg,
        ['--fg' as string]: fg,
        ['--r' as string]: `${ROT[k % ROT.length]}deg`,
        ['--dx' as string]: `${pos.dx}px`,
        ['--dy' as string]: `${pos.dy}px`,
      }}
      {...handlers}
    >
      {label}
    </span>
  );
}

export default function Skills() {
  const [draggable, setDraggable] = useState(false);
  useEffect(() => setDraggable(matchMedia('(pointer: fine)').matches), []);

  return (
    <section className="wrap block" id="skills">
      <div className="head">
        <h2>
          <Handwritten src={handwriting.skills} text="skills" />
        </h2>
      </div>
      {draggable && <p className="hint">psst, you can drag these around</p>}
      <div className="shelf">
        <h3>languages</h3>
        <div className="stks">
          {skills.languages.map((s, i) => (
            <Sticker key={s} label={s} k={i} draggable={draggable} />
          ))}
        </div>
      </div>
      <div className="shelf">
        <h3>tools</h3>
        <div className="stks">
          {skills.tools.map((s, i) => (
            <Sticker key={s} label={s} k={i + 5} draggable={draggable} />
          ))}
        </div>
      </div>
    </section>
  );
}

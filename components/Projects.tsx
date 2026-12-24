'use client';

import { useState } from 'react';
import { projects, type LinkKind } from '@/data/content';
import { DevpostIcon, GitHubIcon, GlobeIcon, VideoIcon } from './Icons';

function LinkIcon({ kind }: { kind: LinkKind }) {
  if (kind === 'github') return <GitHubIcon size={20} />;
  if (kind === 'devpost') return <DevpostIcon />;
  if (kind === 'video') return <VideoIcon />;
  return <GlobeIcon />;
}

export default function Projects() {
  const [sel, setSel] = useState(0);
  const p = projects[sel];
  const pick = (i: number) => () => setSel(i);

  return (
    <section id="work" className="section">
      <h2 className="h2">projects</h2>
      <div className="pgrid">
        <div className="plist">
          {projects.map((q, i) => (
            <button
              key={q.title}
              type="button"
              className={'pick' + (i === sel ? ' on' : '')}
              aria-pressed={i === sel}
              onClick={pick(i)}
              onMouseEnter={pick(i)}
              onFocus={pick(i)}
            >
              <span className="n">{String(i + 1).padStart(2, '0')}</span>
              <span className="t">{q.title}</span>
              <span className="y">{q.year}</span>
            </button>
          ))}
        </div>

        <div className="panel" aria-live="polite">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={p.img} alt={p.alt} />
          <div className="body">
            <div className="top">
              <h3>{p.title}</h3>
              <span className="date">{p.date}</span>
            </div>
            <p>{p.desc}</p>
            <span className="tags">{p.tags}</span>
            {p.links.length > 0 && (
              <div className="links">
                {p.links.map((k) => (
                  <a key={k.href} className="lp" href={k.href} target="_blank" rel="noreferrer">
                    <LinkIcon kind={k.kind} />
                    {k.label}
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* load every cover up front so switching projects is instant */}
      <div hidden>
        {projects.map((q) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img key={q.img} src={q.img} alt="" />
        ))}
      </div>
    </section>
  );
}

import { jobs } from '@/data/content';

export default function Experience() {
  return (
    <section id="experience" className="section">
      <h2 className="h2">experience</h2>
      <div className="xlist">
        {jobs.map((j) => (
          <a key={j.org} className="xrow" href={j.url} target="_blank" rel="noreferrer">
            <span className="dates">{j.dates}</span>
            <span className="who">
              <span className="org">{j.org}</span>
              <span className="role">{j.role}</span>
            </span>
            <span className="desc">{j.line}</span>
            <span className="arr" aria-hidden="true">↗</span>
          </a>
        ))}
      </div>
    </section>
  );
}

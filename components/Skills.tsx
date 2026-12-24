import { skills } from '@/data/content';

export default function Skills() {
  return (
    <section id="skills" className="section">
      <h2 className="h2">skills</h2>
      <div className="skills">
        {skills.map((s) => (
          <span key={s.name} className="sk" role="img" aria-label={s.name} title={s.name}>
            <span className="ico" style={{ '--icon': `url(/skills/${s.file}.svg)` } as React.CSSProperties} />
            <span className="skl" aria-hidden="true">{s.name}</span>
          </span>
        ))}
      </div>
    </section>
  );
}

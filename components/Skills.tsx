import { handwriting, skills, type Skill } from '@/data/content';
import Handwritten from './Handwritten';

function Group({ title, items }: { title: string; items: Skill[] }) {
  return (
    <div className="skill-group">
      <h3>{title}</h3>
      <ul className="skill-list">
        {items.map((s) => (
          <li key={s.name} className="skill" tabIndex={0} aria-label={s.name}>
            <span className="skill-icons" aria-hidden="true">
              {s.icons.map((src) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img key={src} src={src} alt="" width={40} height={40} />
              ))}
            </span>
            <span className="skill-name" aria-hidden="true">
              {s.name}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Skills() {
  return (
    <section className="wrap block" id="skills">
      <div className="head">
        <h2>
          <Handwritten src={handwriting.skills} text="skills" />
        </h2>
      </div>
      <Group title="Languages" items={skills.languages} />
      <Group title="Frameworks and tools" items={skills.tools} />
    </section>
  );
}

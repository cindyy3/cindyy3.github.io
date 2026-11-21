import { handwriting, skills, type Skill } from '@/data/content';
import Handwritten from './Handwritten';

function Group({ title, items }: { title: string; items: Skill[] }) {
  return (
    <div className="skill-group">
      <h3>{title}</h3>
      <ul className="skill-list">
        {items.map((s) => (
          <li key={s.name} className="skill">
            {s.icons.map((src, k) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={src} src={src} alt={k === 0 ? s.name : ''} title={s.name} width={60} height={60} />
            ))}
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

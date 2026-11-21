import { awards } from '@/data/content';
import { Ribbon } from './Doodles';

const tilts = [-3, 2, -1, 3];

export default function Awards() {
  return (
    <section className="wrap block" id="awards">
      <div className="head">
        <h2>shiny things</h2>
        <p>Awards</p>
      </div>
      <ul className="awards">
        {awards.map((a, i) => (
          <li key={a.name} className="award" style={{ ['--r' as string]: `${tilts[i % tilts.length]}deg` }}>
            <Ribbon className="rib" />
            <h3>{a.name}</h3>
            <p>{a.detail}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

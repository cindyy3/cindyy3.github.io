import { handwriting, site } from '@/data/content';
import Handwritten from './Handwritten';
import { PaperPlane } from './Doodles';

export default function Contact() {
  return (
    <section className="wrap contact" id="hi">
      <div className="row">
        <h2>
          <Handwritten src={handwriting.contact} text="thanks for stopping by! keep in touch" />
        </h2>
        <PaperPlane className="plane" />
      </div>
      <div className="actions">
        <a href={`mailto:${site.email}`} className="plink">
          {site.email}
        </a>
        {site.links.map((l) => (
          <a
            key={l.label}
            href={l.href}
            className="plink"
            {...(l.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
          >
            {l.label}
          </a>
        ))}
      </div>
      <p className="foot">
        {site.footer}, {new Date().getFullYear()}
      </p>
    </section>
  );
}

'use client';

import { useState } from 'react';
import { handwriting, site } from '@/data/content';
import Handwritten from './Handwritten';
import { PaperPlane } from './Doodles';

export default function Contact() {
  const [note, setNote] = useState('');
  const [show, setShow] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setNote('copied!');
    } catch {
      setNote(`here it is: ${site.email}`);
    }
    setShow(true);
    setTimeout(() => setShow(false), 2200);
  };

  return (
    <section className="wrap contact" id="hi">
      <div className="row">
        <h2>
          <Handwritten src={handwriting.contact} text="thanks for stopping by! keep in touch" />
        </h2>
        <PaperPlane className="plane" />
      </div>
      <div className="actions">
        <button className="copy" type="button" onClick={copy}>
          Copy my email
        </button>
        <span className={`copied${show ? ' on' : ''}`} role="status">
          {note}
        </span>
        {site.links.map((l) => (
          <a key={l.label} href={l.href} className="plink" rel={l.href.startsWith('http') ? 'noopener' : undefined}>
            {l.label}
          </a>
        ))}
      </div>
      <p className="mail">{site.email}</p>
      <p className="foot">
        {site.footer}, {new Date().getFullYear()}
      </p>
    </section>
  );
}

import { site } from '@/data/content';

export default function Header() {
  return (
    <header className="header">
      <span>{site.tagline}</span>
      <nav>
        <a className="ul" href="#experience">experience</a>
        <a className="ul" href="#work">projects</a>
        <a className="ul" href={`mailto:${site.email}`}>contact</a>
      </nav>
    </header>
  );
}

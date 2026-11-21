import { Star } from './Doodles';

export default function Header() {
  return (
    <header className="wrap top">
      <a className="logo" href="#top" aria-label="Cindy Yang, back to top">
        <Star />
      </a>
      <nav aria-label="Sections">
        <a href="#experience">experience</a>
        <a href="#projects">projects</a>
        <a href="#skills">skills</a>
        <a href="#hi">contact</a>
      </nav>
    </header>
  );
}

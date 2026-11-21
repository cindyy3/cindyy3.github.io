import { handwriting } from '@/data/content';
import Handwritten from './Handwritten';

export default function Header() {
  return (
    <header className="wrap top">
      <a className="logo" href="#top">
        <Handwritten src={handwriting.logo} text="cindy y." />
      </a>
      <nav aria-label="Sections">
        <a href="#experience">experience</a>
        <a href="#projects">projects</a>
        <a href="#awards">awards</a>
        <a href="#skills">skills</a>
        <a href="#hi">say hi</a>
      </nav>
    </header>
  );
}

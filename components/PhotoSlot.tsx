import type { Project } from '@/data/content';

// Shows the project's photo if it has one, otherwise an empty placeholder frame.
export default function PhotoSlot({ project, label }: { project: Project; label: string }) {
  if (project.image) {
    // Plain <img> because the site is exported as static files for GitHub Pages
    // eslint-disable-next-line @next/next/no-img-element
    return <img className="photo" src={project.image} alt={project.imageAlt ?? `Screenshot of ${project.title}`} />;
  }
  return <div className="photo empty">{label}</div>;
}

// Shows your handwriting image if you've added one, otherwise the handwriting font.
export default function Handwritten({ src, text }: { src: string; text: string }) {
  if (!src) return <>{text}</>;
  // eslint-disable-next-line @next/next/no-img-element
  return <img className="hw" src={src} alt={text} />;
}

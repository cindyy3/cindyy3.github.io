// Hand-drawn pink doodles, drawn as simple SVG paths.
type Props = { className?: string };

export function Star({ className }: Props) {
  return (
    <svg aria-hidden="true" className={`ink ${className ?? ''}`} viewBox="0 0 24 24">
      <path d="M12 2.5 L14.3 9.1 L21.4 9.4 L15.8 13.8 L17.9 20.9 L12 16.8 L6.1 21 L8.2 13.8 L2.6 9.5 L9.7 9.2 Z" />
    </svg>
  );
}

export function Squiggle({ className }: Props) {
  return (
    <svg aria-hidden="true" className={`ink ${className ?? ''}`} viewBox="0 0 120 20">
      <path d="M3 12 Q13 2 23 12 T43 12 T63 12 T83 12 T103 12 T117 10" />
    </svg>
  );
}

export function CurvyArrow({ className }: Props) {
  return (
    <svg aria-hidden="true" className={`ink ${className ?? ''}`} viewBox="0 0 100 100">
      <path d="M12 12 C48 4 82 30 70 78" />
      <path d="M58 70 L70 80 L80 66" />
    </svg>
  );
}

export function Ribbon({ className }: Props) {
  return (
    <svg aria-hidden="true" className={`ink ${className ?? ''}`} viewBox="0 0 84 100">
      <circle cx="42" cy="36" r="24" />
      <circle cx="42" cy="36" r="15" />
      <path d="M28 56 L20 94 L34 84 L40 96 L44 60 M56 56 L64 94 L50 84 L44 96" />
    </svg>
  );
}

export function PaperPlane({ className }: Props) {
  return (
    <svg aria-hidden="true" className={`ink ${className ?? ''}`} viewBox="0 0 200 110">
      <path d="M4 96 C40 92 60 60 96 70 S140 60 150 50" strokeDasharray="5 7" />
      <path d="M150 50 L196 30 L176 76 L168 58 Z M168 58 L196 30" />
    </svg>
  );
}

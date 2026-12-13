/** Ilustração própria, usada enquanto não houver foto cadastrada. */
export function AcArt() {
  return (
    <svg className="ac-art" viewBox="0 0 480 340" role="img" aria-label="Ilustração de um ar-condicionado split em funcionamento">
      <rect width="480" height="340" rx="24" fill="#10305c" />
      <rect x="60" y="56" width="360" height="104" rx="22" fill="#f4f9fd" />
      <path d="M60 124h360v14a22 22 0 0 1-22 22H82a22 22 0 0 1-22-22z" fill="#d6e8f6" />
      <rect x="92" y="134" width="296" height="10" rx="5" fill="#0a1f3d" />
      <circle cx="388" cy="96" r="5" fill="#2bd47d" />
      <text x="96" y="102" fontSize="22" fontWeight="700" fill="#0a1f3d">23°C</text>
      <g className="airflow" fill="none" stroke="#5fdcea" strokeWidth="5" strokeLinecap="round">
        <path d="M130 180c-6 40-28 70-68 92" /><path d="M200 182c0 46-12 84-36 118" />
        <path d="M280 182c0 46 12 84 36 118" /><path d="M350 180c6 40 28 70 68 92" />
      </g>
    </svg>
  );
}

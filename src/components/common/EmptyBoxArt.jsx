// Hand-drawn empty state: an open, empty box with a moon and a few stars (matches the night theme)
const EmptyBoxArt = ({ className = 'h-36 w-44' }) => (
  <svg viewBox="0 0 200 160" className={className} fill="none" aria-hidden="true">
    <path d="M150 22a15 15 0 1 0 12 24 12 12 0 0 1-12-24Z" stroke="#8BBB92" strokeWidth="1.6" strokeLinejoin="round" />
    <circle cx="48" cy="30" r="1.8" fill="#e9ebf3" />
    <circle cx="78" cy="16" r="1.2" fill="#9aa1b2" />
    <circle cx="116" cy="38" r="1.4" fill="#e9ebf3" />
    <circle cx="28" cy="70" r="1.2" fill="#9aa1b2" />
    <path d="M100 44v16M92 52h16" stroke="#e9ebf3" strokeWidth="1.2" strokeLinecap="round" opacity="0.55" />
    <path d="M44 92l56-18 56 18-56 20-56-20Z" stroke="#e9ebf3" strokeWidth="1.6" strokeLinejoin="round" opacity="0.9" />
    <path d="M44 92v34l56 20v-34M156 92v34l-56 20" stroke="#e9ebf3" strokeWidth="1.6" strokeLinejoin="round" opacity="0.9" />
    <path d="M44 92L26 80l50-14M156 92l18-12-50-14" stroke="#8BBB92" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round" />
    <path d="M70 148h60" stroke="#e9ebf3" strokeWidth="1.2" strokeLinecap="round" opacity="0.25" strokeDasharray="2 6" />
  </svg>
)

export default EmptyBoxArt

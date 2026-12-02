const trees: [number, number, number][] = [[380, 246, 1.4], [470, 256, 1.1], [560, 236, 1.5], [740, 226, 1.8], [880, 262, 1.6]];
export default function Scene() {
  return (
    <svg viewBox="0 0 960 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#091640" /><stop offset=".7" stopColor="#2a4f94" /></linearGradient>
        <g id="tree"><rect x="14" y="60" width="12" height="20" fill="#5b3b22" /><rect y="40" width="40" height="20" fill="#157a46" /><rect x="6" y="20" width="28" height="20" fill="#1a8f54" /><rect x="12" y="4" width="16" height="16" fill="#1fa862" /><rect y="40" width="40" height="6" fill="#fff" /><rect x="6" y="20" width="28" height="6" fill="#fff" /><rect x="12" y="4" width="16" height="6" fill="#fff" /></g>
      </defs>
      <rect width="960" height="400" fill="url(#sk)" /><circle cx="760" cy="90" r="34" fill="#f2f7ff" />
      <polygon points="300,310 470,120 560,210 640,140 840,310" fill="#2b4a86" /><polygon points="470,120 498,160 470,152 446,170" fill="#fff" /><polygon points="640,140 668,176 640,170 616,184" fill="#fff" />
      <rect y="300" width="960" height="100" fill="#e8f3ff" /><rect y="340" width="960" height="60" fill="#cfe4fb" />
      {trees.map(([x, y, k]) => <use key={x} href="#tree" transform={`translate(${x} ${y}) scale(${k})`} />)}
    </svg>
  );
}

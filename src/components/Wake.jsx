// Crest lines of a Kelvin ship wake, from the deep-water stationary-phase
// solution: x = C cos(t)(1 + sin²t), y = C cos²(t) sin(t), one C per crest.
// The pattern always fits a wedge of 19.47° either side, whatever the speed.
const CRESTS = 15;
const SPACING = 46;
const STEPS = 120;
const LIMIT = 1.5; // radians; the crests pile up at the bow beyond this

const crest = (n) => {
  const c = n * SPACING;
  const points = [];
  for (let i = 0; i <= STEPS; i += 1) {
    const t = -LIMIT + (2 * LIMIT * i) / STEPS;
    const x = c * Math.cos(t) * (1 + Math.sin(t) ** 2);
    const y = c * Math.cos(t) ** 2 * Math.sin(t);
    points.push(`${x.toFixed(1)},${y.toFixed(1)}`);
  }
  return points.join(' ');
};

const PATHS = Array.from({ length: CRESTS }, (_, i) => crest(i + 1));

const Wake = ({ className }) => (
  <svg
    viewBox="-6 -250 640 500"
    preserveAspectRatio="xMinYMid slice"
    className={className}
    aria-hidden="true"
  >
    <g fill="none" stroke="currentColor" strokeWidth="1.6">
      {PATHS.map((points, i) => (
        <polyline key={points} points={points} opacity={1 - i * 0.05} />
      ))}
    </g>
  </svg>
);

export default Wake;

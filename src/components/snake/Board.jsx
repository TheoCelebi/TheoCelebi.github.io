import { useId } from 'react';
import { BODY } from '../mascot/shape.js';
import { HEIGHT, UNIT, WIDTH, centre } from './paint.js';

const PUPIL = '#12100e';
// Le rond de la goutte, sans sa pointe, est centré sur la case.
const HEAD = 'scale(0.5) translate(-48.5 -58)';
// Une petite goutte à avaler, centrée elle aussi.
const DROP = 'M0 -9.5C-0.5 -5 6.5 -1.5 6.5 3A6.5 6.5 0 0 1 -6.5 3C-6.5 -1.5 -0.5 -5 0 -9.5Z';
// La tache qu'il laisse quand il se cogne.
const STAIN =
  'M-4 -25C2 -32 9 -24 8 -17C15 -23 25 -19 21 -10C31 -9 32 2 22 4C30 10 23 21 14 16C14 26 2 30 -2 20C-9 28 -20 22 -16 13C-27 15 -32 4 -22 -1C-31 -8 -23 -19 -14 -14C-15 -21 -9 -26 -4 -25Z';

/** Le plateau : la traîne et la position de la tête sont mises à jour par paint.js. */
export default function Board({ svgRef, drop, gulp, splash, end, label }) {
  const dots = useId();

  return (
    <svg
      ref={svgRef}
      className="snake-svg"
      viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
      role="img"
      aria-label={label}
      data-end={end ?? undefined}
    >
      <pattern id={dots} width={UNIT} height={UNIT} patternUnits="userSpaceOnUse">
        <circle cx={UNIT / 2} cy={UNIT / 2} r="1.1" fill="var(--ink)" opacity="0.32" />
      </pattern>
      <rect width={WIDTH} height={HEIGHT} fill={`url(#${dots})`} />

      {drop ? (
        // La clé change à chaque goutte : elle réapparaît avec son petit rebond.
        <g key={`${drop.x}-${drop.y}-${drop.ink}`} transform={`translate(${centre(drop.x)} ${centre(drop.y)})`}>
          <path className="snake-drop" d={DROP} fill={drop.ink} />
        </g>
      ) : null}

      <g className="snake-outline" />
      <g className="snake-trail" />

      <g className="snake-head">
        <path className="snake-stain" d={STAIN} />
        <g className="snake-shape">
          <path d={BODY} transform={HEAD} fill="var(--accent)" stroke="var(--ink)" strokeWidth="4.5" strokeLinejoin="round" />
        </g>
        <g className="snake-face">
          <g transform={HEAD}>
            <g className="snake-eyes">
              <ellipse cx="38" cy="54" rx="8" ry="9.5" fill="#ffffff" />
              <ellipse cx="59" cy="54" rx="8" ry="9.5" fill="#ffffff" />
              <g className="snake-pupils" fill={PUPIL}>
                <circle cx="38" cy="54" r="4.5" />
                <circle cx="59" cy="54" r="4.5" />
              </g>
            </g>
            <path
              className="snake-crossed"
              d="M33 49L43 59M43 49L33 59M54 49L64 59M64 49L54 59"
              stroke={PUPIL}
              strokeWidth="4"
              strokeLinecap="round"
            />
            <path className="snake-smile" d="M43 70Q48.5 76 54 70" fill="none" stroke={PUPIL} strokeWidth="3.5" strokeLinecap="round" />
            <ellipse className="snake-mouth" cx="48.5" cy="72" rx="6" ry="6.5" fill={PUPIL} />
          </g>
        </g>
      </g>

      {gulp ? (
        <text
          key={gulp.id}
          className="snake-gulp"
          x={Math.min(Math.max(centre(gulp.x), 48), WIDTH - 48)}
          y={Math.max(centre(gulp.y) - UNIT, 26)}
        >
          {gulp.text}
        </text>
      ) : null}
      {end && end !== 'full' ? (
        <text className="snake-splash" x={WIDTH / 2} y="84">
          {splash}
        </text>
      ) : null}
    </svg>
  );
}

import { useLanguage } from '../../context/LanguageContext.jsx';
import { ACCENT, INK, ON_ACCENT, PAPER, Txt, anim } from './parts.jsx';

const TILES = [
  ['Nina', 296, 96],
  ['Sam', 462, 96],
  ['Lou', 296, 188],
  ['Max', 462, 188],
];
const PHONES = [312, 398, 484, 570];
// Un vote part d'un téléphone (x, y : écart avec la case d'arrivée) et se pose sur une case.
const VOTES = [
  { name: 'reck-vote-1', cx: 424, cy: 150, x: -97, y: 205 },
  { name: 'reck-vote-2', cx: 590, cy: 242, x: -177, y: 113 },
  { name: 'reck-vote-3', cx: 390, cy: 150, x: 109, y: 205 },
];

/** Un son passe à l'aveugle, chacun vote depuis son téléphone, puis la réponse tombe. */
export default function BlindReckScene() {
  const { t } = useLanguage();

  return (
    <>
      <circle cx={146} cy={146} r={112} fill={INK} />
      <g {...anim('scene-spin', { d: '3.2s', e: 'linear' })}>
        <circle cx={146} cy={146} r={112} fill="none" />
        {[94, 78, 62].map((r) => (
          <circle key={r} cx={146} cy={146} r={r} fill="none" stroke={PAPER} strokeWidth="1.5" opacity="0.45" />
        ))}
        <path d="M72 88A94 94 0 0 1 118 56M220 204A94 94 0 0 1 174 236" fill="none" stroke={PAPER} strokeWidth="7" />
      </g>
      <circle cx={146} cy={146} r={42} fill={ACCENT} />
      <Txt x={146} y={166} size={56} anchor="middle" fill={ON_ACCENT} font="display">
        ?
      </Txt>

      {Array.from({ length: 11 }, (_, index) => (
        <rect
          key={index}
          x={36 + index * 20}
          y={292}
          width={13}
          height={84}
          fill={INK}
          {...anim('scene-bars', {
            d: `${0.7 + (index % 4) * 0.13}s`,
            w: `${-index * 0.17}s`,
            transform: `scaleY(${0.3 + ((index * 7) % 6) / 9})`,
            transformOrigin: '50% 100%',
          })}
        />
      ))}

      <Txt x={296} y={70} size={42} font="display">
        {t({ fr: 'QUI A MIS CE SON ?', en: 'WHO ADDED THIS?' })}
      </Txt>
      {TILES.map(([name, x, y]) => (
        <g key={name}>
          <rect x={x} y={y} width={150} height={76} fill={PAPER} stroke={INK} strokeWidth="5" />
          <Txt x={x + 18} y={y + 35} size={27}>
            {name}
          </Txt>
        </g>
      ))}
      <g {...anim('reck-reveal')}>
        <rect x={296} y={96} width={150} height={76} fill={ACCENT} stroke={INK} strokeWidth="5" />
        <Txt x={314} y={131} size={27} fill={ON_ACCENT}>
          Nina
        </Txt>
      </g>

      {/* Le temps qui reste : plus on vote tôt, plus on marque. */}
      <rect x={296} y={286} width={316} height={22} fill={PAPER} stroke={INK} strokeWidth="5" />
      <rect
        x={298}
        y={288}
        width={312}
        height={18}
        fill={ACCENT}
        {...anim('reck-timer', { e: 'linear', transform: 'scaleX(0)', transformOrigin: '0 50%' })}
      />

      {PHONES.map((x) => (
        <g key={x}>
          <rect x={x} y={328} width={30} height={52} rx={4} fill={INK} />
          <rect x={x + 5} y={334} width={20} height={34} fill={PAPER} />
        </g>
      ))}
      {VOTES.map((vote) => (
        <circle
          key={vote.name}
          cx={vote.cx}
          cy={vote.cy}
          r={12}
          fill={INK}
          stroke={PAPER}
          strokeWidth="4"
          {...anim(vote.name, { '--x': `${vote.x}px`, '--y': `${vote.y}px` })}
        />
      ))}

      <g transform="rotate(-8 146 146)">
        <g {...anim('reck-stamp')}>
          <rect x={36} y={118} width={234} height={72} fill={ACCENT} />
          <rect x={26} y={108} width={234} height={72} fill={INK} stroke={PAPER} strokeWidth="4" />
          <Txt x={143} y={158} size={39} anchor="middle" fill={PAPER} font="display">
            {t({ fr: "C'ÉTAIT NINA !", en: 'IT WAS NINA!' })}
          </Txt>
        </g>
      </g>
    </>
  );
}

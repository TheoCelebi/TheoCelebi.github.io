import { useLanguage } from '../../context/LanguageContext.jsx';
import { BLUE, GREEN, INK, ORANGE, PAPER, RED, Txt, YELLOW, anim } from './parts.jsx';

const hexagon = (cx, cy, r) =>
  [90, 150, 210, 270, 330, 30]
    .map((deg) => {
      const angle = (deg * Math.PI) / 180;
      return `${(cx + r * Math.cos(angle)).toFixed(1)},${(cy + r * Math.sin(angle)).toFixed(1)}`;
    })
    .join(' ');

const burst = (cx, cy) =>
  Array.from({ length: 24 }, (_, i) => {
    const r = i % 2 ? 46 : 88;
    const angle = (Math.PI * i) / 12;
    return `${(cx + r * Math.cos(angle)).toFixed(1)},${(cy + r * Math.sin(angle)).toFixed(1)}`;
  }).join(' ');

/** Des requêtes en route vers une instance : x et y donnent le trajet complet. */
function Requests({ x, y, shift = 0 }) {
  return [0, 1].map((index) => (
    <circle
      key={index}
      cx={146}
      cy={164}
      r={10}
      fill={YELLOW}
      stroke={INK}
      strokeWidth="3"
      {...anim('scene-travel', {
        d: '1.4s',
        w: `${-(index * 0.7 + shift)}s`,
        e: 'linear',
        '--x': `${x}px`,
        '--y': `${y}px`,
        transform: `translate(${x * (0.3 + index * 0.4)}px, ${y * (0.3 + index * 0.4)}px)`,
      })}
    />
  ));
}

function Pod({ cy, ready = true }) {
  return (
    <>
      <polygon points={hexagon(330, cy, 68)} fill={ready ? BLUE : PAPER} stroke={INK} strokeWidth="5" />
      <Txt x={330} y={cy + 2} size={29} anchor="middle" fill={ready ? PAPER : INK}>
        web
      </Txt>
      <Txt x={330} y={cy + 30} size={23} anchor="middle" fill={ready ? PAPER : INK} font="mono">
        {ready ? '1/1' : '0/1'}
      </Txt>
    </>
  );
}

/** Une instance web est supprimée : l'autre prend tout, Kubernetes la recrée. */
export default function TaskBoardScene() {
  const { t } = useLanguage();

  return (
    <>
      <path d="M146 164L330 84M146 164L330 244M330 84L540 164M330 244L540 164" stroke={INK} strokeWidth="4" />
      <Requests x={150} y={-65} />
      <g {...anim('task-extra', { opacity: 0 })}>
        <Requests x={150} y={-65} shift={0.35} />
      </g>
      <g {...anim('task-normal')}>
        <Requests x={150} y={65} shift={0.2} />
      </g>

      <rect x={28} y={116} width={118} height={96} fill={PAPER} stroke={INK} strokeWidth="5" />
      <rect x={28} y={116} width={118} height={24} fill={ORANGE} stroke={INK} strokeWidth="5" />
      {[42, 58, 74].map((x) => (
        <circle key={x} cx={x} cy={128} r={4.5} fill={INK} />
      ))}
      <rect x={44} y={156} width={86} height={9} fill={INK} />
      <rect x={44} y={174} width={62} height={9} fill={INK} />
      <rect x={44} y={192} width={74} height={9} fill={INK} />

      <Pod cy={84} />

      <polygon points={hexagon(330, 244, 68)} fill={PAPER} stroke={INK} strokeWidth="4" strokeDasharray="9 8" />
      <g {...anim('task-pod')}>
        <Pod cy={244} />
        <g {...anim('task-starting', { opacity: 0 })}>
          <Pod cy={244} ready={false} />
        </g>
      </g>
      <g {...anim('task-burst', { opacity: 0 })}>
        <polygon points={burst(330, 244)} fill={RED} stroke={INK} strokeWidth="5" />
        <path d="M308 222L352 266M352 222L308 266" stroke={PAPER} strokeWidth="12" />
      </g>

      <path
        d="M482 118V212C482 242 608 242 608 212V118"
        fill={PAPER}
        stroke={INK}
        strokeWidth="5"
      />
      <ellipse cx={545} cy={118} rx={63} ry={21} fill={YELLOW} stroke={INK} strokeWidth="5" />
      <Txt x={545} y={190} size={27} anchor="middle">
        {t({ fr: 'base', en: 'data' })}
      </Txt>

      <rect x={28} y={332} width={584} height={48} fill={INK} />
      <g {...anim('task-line-1', { opacity: 0 })}>
        <Txt x={46} y={364} size={24} fill={PAPER} font="mono">
          $ kubectl delete pod web
        </Txt>
      </g>
      <g {...anim('task-line-2', { opacity: 0 })}>
        <Txt x={46} y={364} size={24} fill={YELLOW} font="mono">
          {t({ fr: 'nouvelle instance : 0/1', en: 'new instance: 0/1' })}
        </Txt>
      </g>
      <g {...anim('task-line-3')}>
        <Txt x={46} y={364} size={24} fill={GREEN} font="mono">
          {t({ fr: '60 requêtes sur 60 réussies', en: '60 of 60 requests succeeded' })}
        </Txt>
      </g>
    </>
  );
}

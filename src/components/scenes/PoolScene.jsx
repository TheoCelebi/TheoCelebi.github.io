import { useLanguage } from '../../context/LanguageContext.jsx';
import { ACCENT, INK, ON_ACCENT, PAPER, Txt, anim, tone } from './parts.jsx';

const SLOTS = [360, 448, 536].flatMap((x) => [40, 116].map((y) => ({ x, y })));
const MINE = { x: 448, y: 116 };

// Une vague par tranche de 80, avec une tranche de marge : le décalage boucle sans saut.
const wave = (y, height) =>
  `M-80 ${y}${Array.from({ length: 11 }, () => `q20 ${-height} 40 0t40 0`).join('')}V420H-80Z`;

/** Le compte à rebours arrive à zéro, les places ouvrent, le bot prend la sienne. */
export default function PoolScene() {
  const { t } = useLanguage();

  return (
    <>
      <Txt x={28} y={58} size={25} font="mono">
        {t({ fr: 'ouverture dans', en: 'opens in' })}
      </Txt>
      {['00:03', '00:02', '00:01', '00:00'].map((time, index) => (
        <g key={time} {...anim(`pool-count-${3 - index}`, index < 3 ? { opacity: 0 } : {})}>
          <Txt x={24} y={188} size={134} font="display">
            {time}
          </Txt>
        </g>
      ))}
      <rect x={28} y={218} width={16} height={16} fill={ACCENT} />
      <Txt x={54} y={234} size={21} font="mono">
        {t({ fr: 'connecté 5 min avant', en: 'login 5 min early' })}
      </Txt>

      {SLOTS.map((slot) => (
        <rect key={`${slot.x}-${slot.y}`} {...slot} width={76} height={64} fill={PAPER} stroke={INK} strokeWidth="5" />
      ))}
      <g {...anim('pool-closed', { opacity: 0 })}>
        {SLOTS.map((slot) => (
          <rect
            key={`${slot.x}-${slot.y}`}
            {...slot}
            width={76}
            height={64}
            fill={tone('bot-piscine')}
            stroke={INK}
            strokeWidth="5"
          />
        ))}
      </g>
      <g {...anim('pool-mine')}>
        <rect {...MINE} width={76} height={64} fill={ACCENT} stroke={INK} strokeWidth="5" />
        <path d="M466 148L480 164L508 130" fill="none" stroke={ON_ACCENT} strokeWidth="10" />
      </g>

      {/* Le bassin : deux vagues, et un nageur entre les deux. */}
      <path d={wave(300, 22)} fill={PAPER} stroke={INK} strokeWidth="5" {...anim('pool-wave-back', { d: '4s', e: 'linear' })} />
      <g {...anim('pool-swim', { d: '11s', w: '-3.04s', e: 'linear', transform: 'translateX(150px)' })}>
        <g {...anim('pool-bob', { d: '1.6s' })}>
          <path d="M-44 312L-14 296L20 316" fill="none" stroke={INK} strokeWidth="12" strokeLinejoin="round" />
          <circle cx={26} cy={300} r={18} fill={PAPER} stroke={INK} strokeWidth="5" />
          <path d="M9 296A18 18 0 0 1 43 296Z" fill={ACCENT} stroke={INK} strokeWidth="5" />
        </g>
      </g>
      <path d={wave(334, 26)} fill={ACCENT} stroke={INK} strokeWidth="5" {...anim('pool-wave-front', { d: '3s', e: 'linear' })} />

      <g {...anim('pool-notice')}>
        <rect x={334} y={204} width={284} height={76} fill={ACCENT} />
        <rect x={326} y={196} width={284} height={76} fill={INK} stroke={PAPER} strokeWidth="4" />
        <Txt x={346} y={229} size={27} fill={PAPER}>
          {t({ fr: 'Place réservée', en: 'Spot booked' })}
        </Txt>
        <Txt x={346} y={258} size={20} fill={PAPER} font="mono">
          {t({ fr: "+0,01 s après l'heure", en: '+0.01 s after opening' })}
        </Txt>
      </g>
    </>
  );
}

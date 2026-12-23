import { useLanguage } from '../../context/LanguageContext.jsx';
import { BLUE, INK, LEAF, PAPER, RED, SOFT, Txt, VIOLET, YELLOW, anim } from './parts.jsx';

// Chaque article garde sa couleur, du titre jusqu'à la phrase qu'il appuie.
const SOURCES = { 1: [BLUE, PAPER], 2: [VIOLET, PAPER], 3: [YELLOW, INK] };

function Ref({ x, y, id }) {
  const [color, text] = SOURCES[id];

  return (
    <>
      <rect x={x} y={y} width={30} height={30} fill={color} />
      <Txt x={x + 15} y={y + 23} size={23} anchor="middle" fill={text} font="mono">
        {id}
      </Txt>
    </>
  );
}

const LINKS = [
  { d: 'M276 140C240 140 240 74 204 74', name: 'source-link-1', id: 1 },
  { d: 'M276 140C240 140 240 200 204 200', name: 'source-link-1', id: 2 },
  { d: 'M276 212C240 212 240 326 204 326', name: 'source-link-2', id: 3 },
];

/** Chaque phrase du résumé se relie à ses articles ; celle qui n'en a pas est supprimée. */
export default function SourceScene() {
  const { t } = useLanguage();

  return (
    <>
      {[28, 154, 280].map((y, index) => (
        <g key={y} {...anim(`source-article-${index + 1}`)}>
          <rect x={28} y={y} width={176} height={92} fill={PAPER} stroke={INK} strokeWidth="5" />
          <rect x={31} y={y + 78} width={170} height={11} fill={SOURCES[index + 1][0]} />
          <Ref x={42} y={y + 15} id={index + 1} />
          <rect x={84} y={y + 17} width={100} height={11} fill={INK} />
          <rect x={84} y={y + 35} width={70} height={11} fill={INK} />
          <rect x={44} y={y + 57} width={142} height={8} fill={INK} opacity="0.35" />
        </g>
      ))}

      <rect x={276} y={28} width={336} height={344} fill={PAPER} stroke={INK} strokeWidth="5" />
      <rect x={300} y={52} width={250} height={18} fill={INK} />
      <rect x={300} y={78} width={170} height={18} fill={INK} />

      {LINKS.flatMap((link) =>
        [
          [INK, 13],
          [SOURCES[link.id][0], 6],
        ].map(([color, width]) => (
          <path
            key={link.d + width}
            d={link.d}
            fill="none"
            stroke={color}
            strokeWidth={width}
            pathLength="1"
            strokeDasharray="1"
            {...anim(link.name)}
          />
        )),
      )}

      <g {...anim('source-text-1', { transformOrigin: '0 50%' })}>
        <rect x={300} y={120} width={286} height={11} fill={INK} />
        <rect x={300} y={144} width={150} height={11} fill={INK} />
      </g>
      <g {...anim('source-ref-1')}>
        <Ref x={462} y={135} id={1} />
        <Ref x={498} y={135} id={2} />
      </g>

      <g {...anim('source-text-2', { transformOrigin: '0 50%' })}>
        <rect x={300} y={192} width={286} height={11} fill={INK} />
        <rect x={300} y={216} width={196} height={11} fill={INK} />
      </g>
      <g {...anim('source-ref-2')}>
        <Ref x={508} y={207} id={3} />
      </g>

      {/* La phrase sans source : écrite, rayée, puis retirée. */}
      <g {...anim('source-unsourced', { opacity: 0 })}>
        <rect x={300} y={268} width={286} height={11} fill={INK} />
        <rect x={300} y={292} width={120} height={11} fill={INK} />
        <rect x={432} y={283} width={30} height={30} fill={SOFT} stroke={INK} strokeWidth="3" strokeDasharray="5 4" />
        <Txt x={447} y={306} size={23} anchor="middle" font="mono">
          ?
        </Txt>
        <path d="M290 312L600 262" stroke={RED} strokeWidth="9" pathLength="1" strokeDasharray="1" {...anim('source-strike')} />
      </g>

      <g transform="rotate(-6 450 308)">
        <g {...anim('source-stamp')}>
          <rect x={334} y={266} width={234} height={84} fill={PAPER} stroke={LEAF} strokeWidth="6" />
          <Txt x={451} y={308} size={38} anchor="middle" fill={LEAF} font="display">
            {t({ fr: 'CONFIRMÉ', en: 'CONFIRMED' })}
          </Txt>
          <Txt x={451} y={336} size={21} anchor="middle" fill={LEAF} font="mono">
            {t({ fr: '2 origines', en: '2 origins' })}
          </Txt>
        </g>
      </g>
    </>
  );
}

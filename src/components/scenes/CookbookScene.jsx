import { useLanguage } from '../../context/LanguageContext.jsx';
import { BLUE, CYAN, INK, ORANGE, PAPER, RED, SALMON, Txt, YELLOW, anim } from './parts.jsx';

const INGREDIENTS = [
  { fr: '500 g poulet haché', en: '500 g chicken', color: SALMON },
  { fr: '1 œuf', en: '1 egg', color: YELLOW },
  { fr: '20 g parmesan', en: '20 g parmesan', color: ORANGE },
];

/** La vidéo tourne, sa voix est transcrite, et la fiche s'écrit avec ses calories. */
export default function CookbookScene() {
  const { t } = useLanguage();

  return (
    <>
      <rect x={32} y={20} width={184} height={360} rx={12} fill={INK} />
      <rect x={44} y={40} width={160} height={320} fill={CYAN} />
      <path d="M60 60V96L92 78Z" fill={RED} />

      {/* La poêle, et trois nuggets qui sautent. */}
      {[86, 118, 150].map((x, index) => (
        <rect
          key={x}
          x={x - 15}
          y={214}
          width={30}
          height={22}
          rx={8}
          fill={YELLOW}
          stroke={INK}
          strokeWidth="5"
          {...anim('cook-toss', { d: '1.5s', w: `${-index * 0.22}s` })}
        />
      ))}
      <path d="M62 240H174L160 270H76Z" fill={INK} />
      <path d="M170 246L204 226" stroke={INK} strokeWidth="11" />

      <rect x={58} y={324} width={132} height={10} fill={PAPER} />
      <rect
        x={58}
        y={324}
        width={132}
        height={10}
        fill={RED}
        {...anim('cook-progress', { e: 'linear', transformOrigin: '0 50%' })}
      />

      {[0, 1, 2, 3, 4].map((index) => (
        <rect
          key={index}
          x={234 + index * 16}
          y={160}
          width={9}
          height={80}
          fill={INK}
          {...anim('scene-bars', {
            d: `${0.6 + (index % 3) * 0.14}s`,
            w: `${-index * 0.19}s`,
            transform: `scaleY(${[0.35, 0.7, 1, 0.6, 0.3][index]})`,
          })}
        />
      ))}

      <rect x={328} y={20} width={284} height={360} fill={PAPER} stroke={INK} strokeWidth="5" />
      <g {...anim('cook-title')}>
        <Txt x={350} y={78} size={48} font="display">
          NUGGETS
        </Txt>
      </g>
      {INGREDIENTS.map((item, index) => (
        <g key={index} {...anim(`cook-line-${index + 1}`)}>
          <rect x={350} y={103 + index * 38} width={15} height={15} fill={item.color} stroke={INK} strokeWidth="3" />
          <Txt x={376} y={119 + index * 38} size={22}>
            {t(item)}
          </Txt>
        </g>
      ))}
      <path d="M350 216H590" stroke={INK} strokeWidth="4" />
      <g {...anim('cook-kcal')}>
        <Txt x={348} y={314} size={92} fill={RED} font="display">
          323
        </Txt>
        <Txt x={496} y={276} size={24} font="mono">
          kcal
        </Txt>
        <Txt x={496} y={306} size={17} font="mono">
          {t({ fr: '/ portion', en: '/ serving' })}
        </Txt>
      </g>
      {/* Répartition de l'énergie : protéines, glucides, lipides. */}
      <g {...anim('cook-macros', { transformOrigin: '0 50%' })}>
        <rect x={350} y={336} width={98} height={22} fill={RED} stroke={INK} strokeWidth="3" />
        <rect x={448} y={336} width={44} height={22} fill={YELLOW} stroke={INK} strokeWidth="3" />
        <rect x={492} y={336} width={98} height={22} fill={BLUE} stroke={INK} strokeWidth="3" />
      </g>
    </>
  );
}

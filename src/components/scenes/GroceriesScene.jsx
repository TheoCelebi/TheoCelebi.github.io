import { useLanguage } from '../../context/LanguageContext.jsx';
import { INK, ORANGE, PAPER, RED, Txt, YELLOW, anim } from './parts.jsx';

// Une couleur par recette : la case d'un ingrédient dit d'où il vient.
const RECIPES = [
  { y: 58, color: RED, text: PAPER, lines: [{ fr: 'Pâtes tomate', en: 'Mozzarella' }, { fr: 'mozzarella', en: 'tomato pasta' }] },
  { y: 222, color: ORANGE, text: INK, lines: [{ fr: 'Risotto aux', en: 'Mushroom' }, { fr: 'champignons', en: 'risotto' }] },
];
const ROWS = [
  { name: { fr: 'Tomates', en: 'Tomatoes' }, grams: 500, tick: 1, from: [RED] },
  { name: { fr: 'Mozzarella', en: 'Mozzarella' }, grams: 250, tick: 2, from: [RED] },
  { name: { fr: 'Oignons', en: 'Onions' }, grams: 200, sum: true, from: [RED, ORANGE] },
  { name: { fr: 'Riz', en: 'Rice' }, grams: 300, from: [ORANGE] },
  { name: { fr: 'Champignons', en: 'Mushrooms' }, grams: 350, from: [ORANGE] },
];

/** Deux recettes remplissent la liste ; l'ingrédient qu'elles partagent est additionné. */
export default function GroceriesScene() {
  const { t } = useLanguage();

  return (
    <>
      {RECIPES.map((recipe, index) => (
        <g key={recipe.y} {...anim(`courses-recipe-${index + 1}`)}>
          <rect x={36} y={recipe.y + 8} width={218} height={112} fill={INK} />
          <rect x={28} y={recipe.y} width={218} height={112} fill={recipe.color} stroke={INK} strokeWidth="5" />
          {recipe.lines.map((line, row) => (
            <Txt key={row} x={46} y={recipe.y + 49 + row * 32} size={25} fill={recipe.text}>
              {t(line)}
            </Txt>
          ))}
        </g>
      ))}

      <rect x={284} y={40} width={328} height={336} fill={PAPER} stroke={INK} strokeWidth="5" />
      {[312, 366, 420, 474, 528, 582].map((x) => (
        <rect key={x} x={x - 6} y={24} width={12} height={32} fill={INK} />
      ))}
      <Txt x={308} y={104} size={34} font="display">
        {t({ fr: 'TOTAL À ACHETER', en: 'TOTAL TO BUY' })}
      </Txt>

      {ROWS.map((row, index) => {
        const y = 128 + index * 48;
        return (
          <g key={row.grams} {...anim(`courses-row-${index + 1}`)}>
            <rect x={308} y={y} width={28} height={28} fill={row.from[0]} />
            {row.from[1] ? <path d={`M336 ${y}V${y + 28}H308Z`} fill={row.from[1]} /> : null}
            <rect x={308} y={y} width={28} height={28} fill="none" stroke={INK} strokeWidth="4" />
            <Txt x={350} y={y + 23} size={23}>
              {t(row.name)}
            </Txt>
            {row.sum ? (
              <>
                <g {...anim('courses-before', { opacity: 0 })}>
                  <Txt x={592} y={y + 23} size={23} anchor="end" font="mono">
                    100 g
                  </Txt>
                </g>
                <g {...anim('courses-after')}>
                  <rect x={504} y={y - 4} width={96} height={36} fill={YELLOW} />
                  <Txt x={592} y={y + 23} size={23} anchor="end" font="mono">
                    200 g
                  </Txt>
                </g>
              </>
            ) : (
              <Txt x={592} y={y + 23} size={23} anchor="end" font="mono">
                {row.grams} g
              </Txt>
            )}
            {row.tick ? (
              <>
                <path
                  d={`M313 ${y + 13}L320 ${y + 22}L338 ${y - 3}`}
                  fill="none"
                  stroke={INK}
                  strokeWidth="7"
                  pathLength="1"
                  strokeDasharray="1"
                  {...anim(`courses-tick-${row.tick}`)}
                />
                <path
                  d={`M346 ${y + 16}H596`}
                  stroke={INK}
                  strokeWidth="4"
                  pathLength="1"
                  strokeDasharray="1"
                  {...anim(`courses-tick-${row.tick}`)}
                />
              </>
            ) : null}
          </g>
        );
      })}
    </>
  );
}

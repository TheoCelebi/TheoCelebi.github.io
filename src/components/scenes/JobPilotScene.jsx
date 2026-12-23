import { useLanguage } from '../../context/LanguageContext.jsx';
import { GREEN, INK, ORANGE, PAPER, SALMON, Txt, YELLOW, anim } from './parts.jsx';

// Offres fictives, les mêmes que sur la capture de la fiche. Dans l'ordre final, par note.
const OFFERS = [
  { id: 'a', title: { fr: 'Fullstack React', en: 'React full-stack' }, minutes: 24, score: 91, color: GREEN },
  { id: 'b', title: { fr: 'Back-end Python', en: 'Python back end' }, minutes: 31, score: 86, color: YELLOW },
  { id: 'c', title: { fr: 'Web junior', en: 'Junior web' }, minutes: 38, score: 79, color: ORANGE },
];

function Offer({ offer, y, copy = false }) {
  const { t } = useLanguage();

  return (
    <>
      <rect
        x={28}
        y={y}
        width={584}
        height={78}
        fill={copy ? SALMON : PAPER}
        stroke={INK}
        strokeWidth="5"
        strokeDasharray={copy ? '12 9' : undefined}
      />
      <Txt x={50} y={y + 35} size={28}>
        {t(offer.title)}
      </Txt>
      <Txt x={50} y={y + 62} size={20} font="mono">
        {copy
          ? t({ fr: 'déjà vue ailleurs', en: 'already seen elsewhere' })
          : t({ fr: `~${offer.minutes} min de trajet`, en: `~${offer.minutes} min commute` })}
      </Txt>
    </>
  );
}

/** Les offres arrivent en vrac, un doublon est écarté, puis la liste se trie par note. */
export default function JobPilotScene() {
  const { t } = useLanguage();

  return (
    <>
      {OFFERS.map((offer, index) => {
        const y = 24 + index * 92;
        return (
          <g key={offer.id} {...anim(`job-offer-${offer.id}`)}>
            <Offer offer={offer} y={y} />
            <g {...anim(`job-score-${offer.id}`)}>
              <rect x={520} y={y} width={92} height={78} fill={offer.color} stroke={INK} strokeWidth="5" />
              <Txt x={566} y={y + 56} size={46} anchor="middle" font="display">
                {offer.score}
              </Txt>
            </g>
          </g>
        );
      })}
      <g {...anim('job-copy', { opacity: 0 })}>
        <Offer offer={OFFERS[0]} y={300} copy />
      </g>
      <g {...anim('job-summary')}>
        <rect x={28} y={312} width={584} height={54} fill={INK} />
        <Txt x={50} y={347} size={23} fill={YELLOW} font="mono">
          {t({ fr: '1 doublon écarté, tri par note', en: '1 duplicate removed, by score' })}
        </Txt>
      </g>
    </>
  );
}

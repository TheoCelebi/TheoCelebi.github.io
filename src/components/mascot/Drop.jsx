/**
 * Le dessin de Pâté : une goutte d'encre à la couleur de la page, avec un accessoire par page.
 * Les classes « m- » sont animées dans styles/mascot.css.
 */
const INK = 'var(--ink)';
const PAPER = 'var(--paper)';
// Les yeux et les traits intérieurs des objets ne changent pas avec le thème.
const EYE = '#ffffff';
const PUPIL = '#12100e';

const BODY = 'M51 6C49 21 75 34 75 58A26.5 26.5 0 0 1 22 58C22 37 47 27 51 6Z';

const line = { stroke: INK, strokeWidth: 3, strokeLinejoin: 'round', strokeLinecap: 'round' };

function Backpack() {
  return (
    <g {...line}>
      <rect x="7" y="40" width="22" height="30" rx="7" fill="var(--c-orange)" />
      <rect x="4" y="53" width="13" height="13" rx="4" fill="var(--c-yellow)" />
    </g>
  );
}

function Helmet() {
  return (
    <g {...line}>
      <path d="M26 41C26 14 40 3 50 3S73 15 73 41Z" fill="var(--c-yellow)" />
      <path d="M50 3V26" strokeWidth="6" stroke="var(--c-orange)" />
      <rect x="19" y="37" width="61" height="7" rx="3.5" fill="var(--c-yellow)" />
    </g>
  );
}

function Glasses() {
  return (
    <g {...line} fill="none">
      <circle cx="41" cy="55" r="10" />
      <circle cx="62" cy="55" r="10" />
    </g>
  );
}

// Ce qu'il tient dans la main droite, autour du point (86, 52).
const HELD = {
  projets: (
    <g {...line}>
      {[
        [79, 39],
        [86, 35],
        [93, 39],
      ].map(([x, y]) => (
        <circle key={x} cx={x} cy={y} r="5" fill="var(--c-yellow)" strokeWidth="2.5" />
      ))}
      <path d="M74 42H98L95 64H77Z" fill="#ffffff" />
      <path d="M82 43.5L83 62.5M90 43.5L89 62.5" stroke="var(--c-red)" strokeWidth="4.5" strokeLinecap="butt" />
      <path d="M74 42H98L95 64H77Z" fill="none" />
    </g>
  ),
  projet: (
    <g {...line}>
      <path d="M78 60L82 52" strokeWidth="6" />
      <circle cx="87" cy="42" r="10" fill="var(--c-cyan)" strokeWidth="4" />
      <path d="M82 41A5 5 0 0 1 86 36.5" stroke="#ffffff" />
    </g>
  ),
  contact: (
    <g {...line}>
      <rect x="73" y="41" width="26" height="19" fill="#ffffff" />
      <path d="M74.5 43L86 53L97.5 43" fill="none" stroke={PUPIL} />
      <circle cx="86" cy="54" r="3" fill="var(--c-red)" stroke="none" />
    </g>
  ),
  introuvable: (
    <g {...line}>
      <path d="M73 42L81 39L90 43L98 40V60L90 63L81 59L73 62Z" fill="var(--c-yellow)" />
      <path d="M81 41V58M90 45V61" stroke={PUPIL} strokeWidth="1.5" />
      <path d="M76 56L84 50L94 47" fill="none" stroke="var(--c-red)" strokeDasharray="3 4" />
    </g>
  ),
};

export default function Drop({ page }) {
  return (
    <svg className="m-drop" viewBox="0 0 104 100" aria-hidden="true" focusable="false">
      <g className="m-legs" {...line} strokeWidth="5" fill="none">
        <path className="m-leg m-leg-left" d="M41 80V92H35" />
        <path className="m-leg m-leg-right" d="M57 80V92H63" />
      </g>
      <g className="m-body">
        {page === 'parcours' ? <Backpack /> : null}
        {/* Un liseré de papier le détache de ce qu'il y a derrière. */}
        <path d={BODY} fill={PAPER} stroke={PAPER} strokeWidth="9" />
        <path className="m-arm-left" d="M24 60L13 69" {...line} strokeWidth="5" />
        <g className="m-arm-right">
          <path d="M73 60L85 54" {...line} strokeWidth="5" />
          {HELD[page] ?? null}
        </g>
        <path d={BODY} fill="var(--accent)" stroke={INK} strokeWidth="4" strokeLinejoin="round" />
        <path d="M32 47C34 41 38 37 42 33" fill="none" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" opacity="0.75" />

        <g className="m-eyes">
          <ellipse cx="41" cy="55" rx="7" ry="8.5" fill={EYE} />
          <ellipse cx="62" cy="55" rx="7" ry="8.5" fill={EYE} />
          <g className="m-pupils">
            <circle cx="42" cy="56" r="4" fill={PUPIL} />
            <circle cx="61" cy="56" r="4" fill={PUPIL} />
          </g>
        </g>
        <g className="m-eyes-closed" fill="none" stroke={PUPIL} strokeWidth="3" strokeLinecap="round">
          <path d="M35 56Q41 61 47 56M56 56Q62 61 68 56" />
        </g>
        <path className="m-smile" d="M46 69Q51.5 75 57 69" fill="none" stroke={PUPIL} strokeWidth="3" strokeLinecap="round" />
        <ellipse className="m-gasp" cx="51.5" cy="71" rx="4" ry="5" fill={PUPIL} />

        {page === 'a-propos' ? <Glasses /> : null}
        {page === 'competences' ? <Helmet /> : null}
      </g>
      <g className="m-zzz" fill={INK} fontFamily="var(--display)">
        <text x="76" y="34" fontSize="15">
          Z
        </text>
        <text x="86" y="20" fontSize="20">
          Z
        </text>
      </g>
    </svg>
  );
}

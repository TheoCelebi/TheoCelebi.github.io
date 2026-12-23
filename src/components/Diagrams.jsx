import { useLanguage } from '../context/LanguageContext.jsx';

/**
 * Schémas des projets sans capture d'écran, dessinés en SVG : ils suivent le thème et la langue.
 * Séparé des composants de galerie, qui n'ont besoin que de <Diagram name="…" />.
 */

const INK = 'var(--ink)';
const PAPER = 'var(--paper)';
const ACCENT = 'var(--accent)';
const MONO = { fontFamily: 'var(--font-mono)', fontWeight: 500 };

function Label({ x, y, size = 20, anchor = 'middle', fill = INK, bold = false, children }) {
  return (
    <text x={x} y={y} textAnchor={anchor} fontSize={size} fill={fill} style={{ ...MONO, fontWeight: bold ? 700 : 500 }}>
      {children}
    </text>
  );
}

function Box({ x, y, width, height = 58, children }) {
  return (
    <>
      <rect x={x + 6} y={y + 6} width={width} height={height} fill={ACCENT} />
      <rect x={x} y={y} width={width} height={height} fill={INK} />
      <Label x={x + width / 2} y={y + height / 2 + 7} fill={PAPER} bold>
        {children}
      </Label>
    </>
  );
}

function Arrow({ x1, x2, y }) {
  return (
    <>
      <line x1={x1} y1={y} x2={x2 - 10} y2={y} stroke={INK} strokeWidth="4" />
      <polygon points={`${x2},${y} ${x2 - 14},${y - 9} ${x2 - 14},${y + 9}`} fill={INK} />
    </>
  );
}

/** Bot de réservation : qui déclenche quoi, puis les étapes autour de l'heure d'ouverture. */
function BookingTimeline() {
  const { t } = useLanguage();
  const steps = [
    { x: 90, time: { fr: '−5 min', en: '−5 min' }, text: { fr: 'connexion', en: 'login' }, above: true },
    { x: 320, time: { fr: 'heure H', en: 'zero hour' }, text: { fr: 'ouverture', en: 'slots open' }, main: true },
    { x: 550, time: { fr: '+0,01 s', en: '+0.01 s' }, text: { fr: 'réservation', en: 'booking' }, above: true },
  ];

  return (
    <>
      <Box x={24} y={48} width={176}>
        cron-job.org
      </Box>
      <Arrow x1={210} x2={240} y={77} />
      <Box x={244} y={48} width={184}>
        GitHub Actions
      </Box>
      <Arrow x1={438} x2={468} y={77} />
      <Box x={472} y={48} width={138}>
        {t({ fr: 'API REST', en: 'REST API' })}
      </Box>

      <line x1={24} y1={232} x2={616} y2={232} stroke={INK} strokeWidth="5" />
      {steps.map((step) => (
        <g key={step.x}>
          <rect
            x={step.x - 13}
            y={219}
            width={26}
            height={26}
            fill={step.main ? ACCENT : PAPER}
            stroke={INK}
            strokeWidth="5"
          />
          <Label x={step.x} y={196} size={26} bold>
            {t(step.time)}
          </Label>
          <Label x={step.x} y={282}>
            {t(step.text)}
          </Label>
        </g>
      ))}

      <line x1={24} y1={318} x2={616} y2={318} stroke={INK} strokeWidth="2" strokeDasharray="6 6" />
      <Label x={320} y={358}>
        {t({ fr: 'puis une notification sur mon téléphone', en: 'then a notification on my phone' })}
      </Label>
    </>
  );
}

/** Bras pick and place : ce que mesure le capteur et ce que calcule le programme. */
function PickTiming() {
  const { t } = useLanguage();

  return (
    <>
      {/* Convoyeur, avec un objet sous le capteur et sa position au moment de la prise. */}
      <rect x={24} y={262} width={420} height={22} fill={INK} />
      {[54, 144, 234, 324, 414].map((x) => (
        <circle key={x} cx={x} cy={296} r={10} fill={PAPER} stroke={INK} strokeWidth="4" />
      ))}
      <rect x={70} y={214} width={48} height={48} fill={ACCENT} stroke={INK} strokeWidth="4" />
      <rect x={336} y={214} width={48} height={48} fill="none" stroke={INK} strokeWidth="4" strokeDasharray="7 6" />

      {/* Capteur */}
      <rect x={70} y={96} width={48} height={30} fill={INK} />
      <line x1={94} y1={126} x2={94} y2={210} stroke={ACCENT} strokeWidth="4" strokeDasharray="8 7" />
      <Label x={94} y={80}>
        {t({ fr: 'capteur : t0', en: 'sensor: t0' })}
      </Label>

      {/* Distance et vitesse */}
      <Arrow x1={134} x2={326} y={238} />
      <Label x={230} y={222} bold>
        d, v
      </Label>

      {/* Bras : épaule, coude, pince */}
      <rect x={474} y={262} width={64} height={44} fill={INK} />
      <polyline
        points="506,262 506,118 360,92 360,150"
        fill="none"
        stroke={INK}
        strokeWidth="16"
        strokeLinejoin="round"
      />
      <circle cx={506} cy={118} r={13} fill={PAPER} stroke={INK} strokeWidth="6" />
      <circle cx={360} cy={92} r={13} fill={PAPER} stroke={INK} strokeWidth="6" />
      <path d="M330 196 V162 H390 V196" fill="none" stroke={ACCENT} strokeWidth="10" />
      <Label x={432} y={60}>
        {t({ fr: 'pince : t_prise', en: 'gripper: t_grab' })}
      </Label>

      {/* Caisse */}
      <path d="M556 226 V304 H620 V226" fill="none" stroke={INK} strokeWidth="6" />
      <Label x={588} y={212} size={18}>
        {t({ fr: 'caisse', en: 'crate' })}
      </Label>

      <rect x={24} y={330} width={592} height={50} fill={INK} />
      <Label x={320} y={363} size={24} fill={PAPER} bold>
        {t({ fr: 't_prise = t0 + d / v − t_pince', en: 't_grab = t0 + d / v − t_gripper' })}
      </Label>
    </>
  );
}

const DIAGRAMS = { booking: BookingTimeline, pick: PickTiming };

/** `label` décrit le schéma aux lecteurs d'écran ; sans lui, le schéma est décoratif. */
export default function Diagram({ name, label, className = '' }) {
  const Drawing = DIAGRAMS[name];

  return (
    <svg
      viewBox="0 0 640 400"
      className={`diagram ${className}`}
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : 'true'}
    >
      <Drawing />
    </svg>
  );
}

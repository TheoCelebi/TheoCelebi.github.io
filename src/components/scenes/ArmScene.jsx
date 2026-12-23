import { useLanguage } from '../../context/LanguageContext.jsx';
import { BLUE, INK, ORANGE, PAPER, RED, Txt, YELLOW, anim } from './parts.jsx';

const SHOULDER = { x: 470, y: 250 };
const REACH = 115;
const ELBOW = SHOULDER.x + REACH;
const WRIST = ELBOW + REACH;
const SIZE = 44;

/** Articulation : pivote autour d'un point du dessin, et non du centre de l'élément. */
const joint = (name, x, degrees) =>
  anim(name, {
    transformBox: 'view-box',
    transformOrigin: `${x}px ${SHOULDER.y}px`,
    transform: `rotate(${degrees}deg)`,
  });

function Item({ x, y }) {
  return <rect x={x - SIZE / 2} y={y} width={SIZE} height={SIZE} fill={RED} stroke={INK} strokeWidth="5" />;
}

/** Un segment du bras : un trait orange cerné d'encre. */
function Segment({ from, to, width }) {
  return (
    <>
      <path d={`M${from} ${SHOULDER.y}H${to}`} stroke={INK} strokeWidth={width} />
      <path d={`M${from} ${SHOULDER.y}H${to}`} stroke={ORANGE} strokeWidth={width - 10} />
    </>
  );
}

const STEPS = [
  { name: 'arm-step-wait', text: { fr: 't_prise = t0 + d / v − t_pince', en: 't_grab = t0 + d / v − t_gripper' } },
  { name: 'arm-step-pick', text: { fr: 'état : prise', en: 'state: pick' }, hidden: true },
  { name: 'arm-step-drop', text: { fr: 'état : dépose', en: 'state: drop' }, hidden: true },
  { name: 'arm-step-back', text: { fr: 'état : retour', en: 'state: return' }, hidden: true },
];

/**
 * Simulation de principe : le capteur voit l'objet, la pince se ferme au bon moment,
 * le bras le dépose dans la caisse. Les angles viennent d'un calcul de cinématique
 * inverse sur deux segments de même longueur (voir les images clés « arm- »).
 */
export default function ArmScene() {
  const { t } = useLanguage();

  return (
    <>
      <rect x={-10} y={262} width={420} height={24} fill={INK} />
      <path
        d="M-10 274H410"
        stroke={PAPER}
        strokeWidth="4"
        strokeDasharray="20 20"
        {...anim('arm-belt', { d: '0.57s', e: 'linear' })}
      />
      {[30, 117, 204, 291, 378].map((x) => (
        <circle key={x} cx={x} cy={300} r={11} fill={PAPER} stroke={INK} strokeWidth="5" />
      ))}

      <g {...anim('arm-item-belt', { e: 'linear' })}>
        <Item x={150} y={262 - SIZE} />
      </g>

      <rect x={122} y={84} width={56} height={34} fill={INK} />
      <path d="M150 118V214" stroke={RED} strokeWidth="6" strokeDasharray="10 8" {...anim('arm-beam')} />
      <Txt x={150} y={68} size={25} anchor="middle" font="mono">
        {t({ fr: 'capteur', en: 'sensor' })}
      </Txt>

      <rect x={540} y={226} width={84} height={62} fill={BLUE} />
      <g {...anim('arm-item-fall', { opacity: 0 })}>
        <Item x={582} y={238} />
      </g>
      <path d="M540 226V288H624V226" fill="none" stroke={INK} strokeWidth="7" />

      <rect x={438} y={252} width={64} height={58} fill={ORANGE} stroke={INK} strokeWidth="5" />
      <g {...joint('arm-shoulder', SHOULDER.x, -98.8)}>
        <Segment from={SHOULDER.x} to={ELBOW} width={28} />
        <g {...joint('arm-elbow', ELBOW, -69)}>
          <Segment from={ELBOW} to={WRIST} width={23} />
          <g {...joint('arm-wrist', WRIST, 167.8)}>
            <g {...anim('arm-item-held', { opacity: 0 })}>
              <Item x={WRIST} y={270} />
            </g>
            <path d={`M${WRIST} 250V264M${WRIST - 38} 264H${WRIST + 38}`} stroke={INK} strokeWidth="9" />
            <path d={`M${WRIST - 38} 260V308`} stroke={INK} strokeWidth="9" {...anim('arm-jaw-left')} />
            <path d={`M${WRIST + 38} 260V308`} stroke={INK} strokeWidth="9" {...anim('arm-jaw-right')} />
            <circle cx={WRIST} cy={250} r={12} fill={PAPER} stroke={INK} strokeWidth="6" />
          </g>
          <circle cx={ELBOW} cy={250} r={15} fill={PAPER} stroke={INK} strokeWidth="6" />
        </g>
        <circle cx={SHOULDER.x} cy={250} r={17} fill={PAPER} stroke={INK} strokeWidth="6" />
      </g>

      <rect x={24} y={334} width={592} height={48} fill={INK} />
      {STEPS.map((step) => (
        <g key={step.name} {...anim(step.name, step.hidden ? { opacity: 0 } : {})}>
          <Txt x={320} y={366} size={25} anchor="middle" fill={YELLOW} font="mono">
            {t(step.text)}
          </Txt>
        </g>
      ))}
    </>
  );
}

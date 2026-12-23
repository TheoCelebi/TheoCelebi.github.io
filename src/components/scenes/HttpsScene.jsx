import { useLanguage } from '../../context/LanguageContext.jsx';
import { ACCENT, INK, ON_ACCENT, PAPER, Txt, anim } from './parts.jsx';

const LOG = [
  { path: '/', status: 200, y: 268 },
  { path: '/absent.html', status: 404, y: 324 },
];

/** Un paquet dans le tunnel : illisible en chemin, il ressort de l'autre côté. */
function Packet({ name, children }) {
  return (
    <g {...anim(name, { e: 'linear', opacity: 0 })}>
      <rect x={259} y={134} width={122} height={44} fill={PAPER} />
      <Txt x={320} y={163} size={20} anchor="middle" font="mono">
        {children}
      </Txt>
    </g>
  );
}

/** Le cadenas se ferme, les requêtes passent chiffrées, le journal note les réponses. */
export default function HttpsScene() {
  const { t } = useLanguage();

  return (
    <>
      <rect width={640} height={400} fill={INK} />
      <path d="M150 122H490M150 190H490" stroke={PAPER} strokeWidth="5" />
      <Txt x={320} y={164} size={21} anchor="middle" fill={PAPER} font="mono">
        {t({ fr: 'tunnel chiffré', en: 'encrypted tunnel' })}
      </Txt>
      <Packet name="https-packet-1">9f3a c71e</Packet>
      <Packet name="https-packet-2">b20d 4e8a</Packet>

      <path
        d="M194 66V48A19 19 0 0 1 232 48V66"
        fill="none"
        stroke={PAPER}
        strokeWidth="9"
        {...anim('https-shackle', { transformOrigin: '100% 100%' })}
      />
      <rect x={182} y={60} width={62} height={48} fill={ACCENT} stroke={PAPER} strokeWidth="5" />
      <rect x={209} y={75} width={8} height={18} fill={ON_ACCENT} />
      <g {...anim('https-tls')}>
        <Txt x={264} y={96} size={38} fill={PAPER} font="display">
          TLS 1.3
        </Txt>
      </g>

      <rect x={28} y={98} width={126} height={116} fill={PAPER} />
      <Txt x={91} y={164} size={26} anchor="middle">
        client
      </Txt>
      <rect x={486} y={98} width={126} height={116} fill={PAPER} />
      <Txt x={549} y={150} size={26} anchor="middle">
        {t({ fr: 'serveur', en: 'server' })}
      </Txt>
      <Txt x={549} y={182} size={26} anchor="middle">
        {t({ fr: 'en C', en: 'in C' })}
      </Txt>
      {/* Un processus par client, créé avec fork. */}
      <g {...anim('https-fork', { opacity: 0 })}>
        <rect x={494} y={40} width={110} height={44} fill={ACCENT} stroke={PAPER} strokeWidth="5" />
        <Txt x={549} y={70} size={23} anchor="middle" fill={ON_ACCENT} font="mono">
          fork()
        </Txt>
      </g>

      {LOG.map((line, index) => (
        <g key={line.path} {...anim(`https-log-${index + 1}`)}>
          <Txt x={28} y={line.y + 29} size={26} fill={PAPER} font="mono">
            GET {line.path}
          </Txt>
          <rect
            x={530}
            y={line.y}
            width={82}
            height={42}
            fill={line.status === 200 ? PAPER : INK}
            stroke={PAPER}
            strokeWidth="4"
          />
          <Txt x={571} y={line.y + 30} size={26} anchor="middle" fill={line.status === 200 ? INK : PAPER} font="mono">
            {line.status}
          </Txt>
        </g>
      ))}
    </>
  );
}

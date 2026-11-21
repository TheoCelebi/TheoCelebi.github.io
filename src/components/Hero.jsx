import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { hero, site } from '../content/site.js';
import { useLanguage } from '../context/LanguageContext.jsx';
import { useClack } from '../hooks/useClack.js';
import { ArrowRightIcon, DownloadIcon } from './icons.jsx';

// Extrémités des lignes de vitesse : elles partent toutes du même foyer.
const SPEED_LINES = [
  [0, 120, 1.5],
  [0, 190, 3],
  [40, 250, 1],
  [0, 300, 4],
  [60, 350, 1.5],
  [0, 400, 2.5],
  [30, 450, 1],
  [0, 500, 4.5],
  [80, 540, 1.5],
  [0, 580, 2],
  [120, 600, 1],
  [200, 600, 3],
];

// Onomatopées qui se succèdent à chaque clic (la première vient du contenu du site).
const SFX_WORDS = [
  { fr: 'BAM !', en: 'BAM!' },
  { fr: 'PAF !', en: 'POW!' },
  { fr: 'VLAN !', en: 'WHAM!' },
  { fr: 'BOUM !', en: 'BOOM!' },
  { fr: 'CRAC !', en: 'KRAK!' },
];

const SFX_LABEL = { fr: 'Faire claquer', en: 'Make it clack' };

// Position de l'onomatopée dans le dessin. Elle reste dans la bande centrale
// (le dessin est recadré en hauteur sur les écrans larges) et assez loin du bord
// droit pour rester entière quand elle grossit.
const SFX_X = 372;
const SFX_Y = 385;
const SFX_ANGLE = -9;

// Éclat dentelé autour de l'onomatopée, centré sur l'origine.
function starPoints(spikes, outer, inner) {
  const points = [];
  for (let i = 0; i < spikes * 2; i += 1) {
    const radius = i % 2 === 0 ? outer : inner;
    const angle = (Math.PI * i) / spikes;
    points.push(`${(Math.cos(angle) * radius * 1.35).toFixed(1)},${(Math.sin(angle) * radius).toFixed(1)}`);
  }
  return points.join(' ');
}

const BURST = starPoints(14, 62, 40);
const SPARKS = starPoints(9, 68, 18);

function prefersReducedMotion() {
  return window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
}

// Décor purement graphique : trame, lignes de vitesse, triangle d'accent.
function MangaArt({ artRef }) {
  return (
    <svg
      ref={artRef}
      className="h-full w-full text-ink"
      viewBox="0 0 400 600"
      preserveAspectRatio="xMaxYMid slice"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <pattern id="trame" width="9" height="9" patternUnits="userSpaceOnUse">
          <circle cx="4.5" cy="4.5" r="1.9" fill="currentColor" />
        </pattern>
      </defs>
      <polygon points="150,0 400,0 400,290" fill="url(#trame)" />
      <g className="speed-lines" stroke="currentColor" fill="none">
        {SPEED_LINES.map(([x, y, width]) => (
          <path key={`${x}-${y}`} d={`M400 400L${x} ${y}`} strokeWidth={width} />
        ))}
      </g>
      <polygon points="250,600 400,330 400,600" fill="var(--accent)" />
    </svg>
  );
}

/**
 * Onomatopée cliquable, dans un second SVG de même cadrage posé au-dessus du texte :
 * elle reste ainsi alignée sur le décor quel que soit le recadrage, sans que le bloc
 * de texte n'intercepte les clics. Seul le groupe « bouton » reçoit le pointeur.
 */
function Sfx({ word, label, onTrigger, popRef, burstPosRef, burstRef, textRef, focusRef }) {
  function handleKeyDown(event) {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      if (!event.repeat) {
        onTrigger();
      }
    }
  }

  return (
    <svg
      className="hero-sfx h-full w-full"
      viewBox="0 0 400 600"
      preserveAspectRatio="xMaxYMid slice"
    >
      <g
        className="sfx-btn"
        role="button"
        tabIndex={0}
        aria-label={label}
        onClick={onTrigger}
        onKeyDown={handleKeyDown}
        transform={`rotate(${SFX_ANGLE} ${SFX_X} ${SFX_Y})`}
      >
        {/* Le groupe extérieur place l'éclat, l'intérieur est animé (sa transformation CSS
            remplacerait sinon l'attribut de position). */}
        <g ref={burstPosRef} aria-hidden="true">
          <g ref={burstRef} className="sfx-burst">
            <polygon points={SPARKS} fill="var(--accent)" />
            <polygon points={BURST} fill="var(--paper)" stroke="var(--ink)" strokeWidth="4" strokeLinejoin="round" />
          </g>
        </g>
        <g ref={popRef} className="sfx-pop">
          <rect
            ref={focusRef}
            className="sfx-focus"
            pointerEvents="all"
            fill="none"
            stroke="var(--accent)" strokeWidth="4" strokeDasharray="10 6" />
          <text
            ref={textRef}
            x={SFX_X}
            y={SFX_Y}
            textAnchor="end"
            fontFamily="Anton, Impact, sans-serif"
            fontSize="62"
            fill="var(--paper)"
            stroke="var(--ink)"
            strokeWidth="5"
            paintOrder="stroke"
            strokeLinejoin="round"
          >
            {word}
          </text>
        </g>
      </g>
    </svg>
  );
}

export default function Hero() {
  const { t } = useLanguage();
  const playClack = useClack();
  const [hits, setHits] = useState(0);

  const artRef = useRef(null);
  const popRef = useRef(null);
  const burstPosRef = useRef(null);
  const burstRef = useRef(null);
  const textRef = useRef(null);
  const focusRef = useRef(null);

  const word = hits === 0 ? t(hero.sfx) : t(SFX_WORDS[(hits - 1) % SFX_WORDS.length]);

  function trigger() {
    playClack();
    setHits((count) => count + 1);
  }

  // Ajuste la zone cliquable, le contour de focus et l'éclat à la taille du mot affiché,
  // puis de nouveau une fois la police Anton chargée.
  useLayoutEffect(() => {
    let cancelled = false;

    function measure() {
      const text = textRef.current;
      if (cancelled || !text?.getBBox) {
        return;
      }
      let box;
      try {
        box = text.getBBox();
      } catch {
        return;
      }
      const margin = 8;
      const rect = focusRef.current;
      rect.setAttribute('x', box.x - margin);
      rect.setAttribute('y', box.y - margin + 4);
      rect.setAttribute('width', box.width + margin * 2);
      rect.setAttribute('height', box.height + margin * 2 - 8);
      burstPosRef.current.setAttribute(
        'transform',
        `translate(${box.x + box.width / 2} ${box.y + box.height / 2})`,
      );
    }

    measure();
    document.fonts?.ready.then(measure).catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [word]);

  // Animation à chaque clic (pas au premier affichage), sauf si le visiteur a demandé moins d'animations.
  useEffect(() => {
    if (hits === 0 || prefersReducedMotion()) {
      return;
    }
    const pop = popRef.current;
    const burst = burstRef.current;
    const art = artRef.current;
    if (!pop?.animate) {
      return;
    }

    const animations = [
      pop.animate(
        [
          { transform: 'scale(0.6) rotate(-6deg)' },
          { transform: 'scale(1.22) rotate(3deg)', offset: 0.35 },
          { transform: 'scale(0.95) rotate(-1deg)', offset: 0.65 },
          { transform: 'scale(1)' },
        ],
        { duration: 420, easing: 'cubic-bezier(0.2, 0.7, 0.2, 1)' },
      ),
      burst.animate(
        [
          { transform: 'scale(0.3) rotate(0deg)', opacity: 1 },
          { transform: 'scale(1) rotate(10deg)', opacity: 1, offset: 0.4 },
          { transform: 'scale(1.15) rotate(14deg)', opacity: 0 },
        ],
        { duration: 480, easing: 'ease-out' },
      ),
      art?.animate(
        [
          { transform: 'translate(0, 0)' },
          { transform: 'translate(-6px, 3px)' },
          { transform: 'translate(5px, -4px)' },
          { transform: 'translate(-3px, -2px)' },
          { transform: 'translate(2px, 2px)' },
          { transform: 'translate(0, 0)' },
        ],
        { duration: 300, easing: 'linear' },
      ),
    ];

    return () => animations.forEach((animation) => animation?.cancel());
  }, [hits]);

  return (
    <section id="accueil" aria-labelledby="titre-accueil" className="hero relative overflow-hidden">
      <div className="hero-art pointer-events-none absolute inset-y-0 right-0 w-[70%] md:w-[46%]">
        <MangaArt artRef={artRef} />
      </div>

      <div className="container-page relative z-10 flex min-h-[calc(100svh-4rem)] flex-col justify-center py-16">
        <p className="eyebrow mb-5 text-base">
          <span aria-hidden="true">&gt; </span>
          <span className="typed" style={{ '--chars': hero.command.length }}>
            {hero.command}
          </span>
          <span className="cursor" aria-hidden="true" />
        </p>

        <h1 id="titre-accueil" className="hero-name display">
          <span className="block">Théo</span>
          <span className="hero-name-last block">Celebi</span>
        </h1>

        <p className="hero-role mt-6">{t(hero.role)}</p>

        <p className="lead mt-6 max-w-xl font-medium">{t(hero.tagline)}</p>
        <p className="text-muted mt-2 max-w-xl">{t(hero.sub)}</p>

        <div className="mt-9 flex flex-wrap gap-4">
          <a className="btn btn-primary" href="#/projets">
            {t(hero.ctaProjects)}
            <ArrowRightIcon size={18} />
          </a>
          {site.cvUrl ? (
            <a className="btn btn-ghost" href={site.cvUrl} download>
              <DownloadIcon size={18} />
              {t(hero.ctaCv)}
            </a>
          ) : null}
          <a className="btn btn-ghost" href="#/contact">
            {t(hero.ctaContact)}
          </a>
        </div>
      </div>

      {/* Placée après le texte pour arriver après les boutons dans l'ordre de tabulation. */}
      <div className="pointer-events-none absolute inset-y-0 right-0 z-20 w-[70%] md:w-[46%]">
        <Sfx
          word={word}
          label={`${word} — ${t(SFX_LABEL)}`}
          onTrigger={trigger}
          popRef={popRef}
          burstPosRef={burstPosRef}
          burstRef={burstRef}
          textRef={textRef}
          focusRef={focusRef}
        />
      </div>
    </section>
  );
}

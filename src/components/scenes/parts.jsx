/**
 * Briques communes aux scènes animées des cartes de projet.
 * Les couleurs sont celles du thème : une scène suit le mode clair, le mode sombre et l'accent de la page.
 */
export const INK = 'var(--ink)';
export const PAPER = 'var(--paper)';
export const ACCENT = 'var(--accent)';
export const ON_ACCENT = 'var(--on-accent)';
export const SOFT = 'var(--soft)';

const FONTS = {
  body: { fontFamily: 'var(--font-sans)', fontWeight: 700 },
  mono: { fontFamily: 'var(--font-mono)', fontWeight: 700 },
  display: { fontFamily: 'var(--display)', fontWeight: 400 },
};

export function Txt({ x, y, size = 24, anchor = 'start', fill = INK, font = 'body', children }) {
  return (
    <text x={x} y={y} fontSize={size} textAnchor={anchor} fill={fill} style={FONTS[font]}>
      {children}
    </text>
  );
}

/**
 * Anime un élément avec les images clés `name` de styles/scenes.css.
 * Le style de base de l'élément est l'image finale de la scène : c'est elle qu'on voit sans
 * animation. `d` durée, `w` décalage, `e` courbe ; le reste est du style ordinaire.
 */
export function anim(name, { d, w, e, ...style } = {}) {
  return {
    'data-a': '',
    style: { '--a': name, ...(d && { '--d': d }), ...(w && { '--w': w }), ...(e && { '--e': e }), ...style },
  };
}

/** Trame de points propre à chaque scène (définie dans Scene.jsx). */
export const tone = (slug) => `url(#trame-${slug})`;

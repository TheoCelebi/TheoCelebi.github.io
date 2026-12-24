/**
 * Briques communes aux scènes animées des cartes de projet.
 * Une façade est une couverture en couleur : ses encres sont fixes, définies dans styles/tokens.css.
 * Texte clair sur RED, BLUE, VIOLET, LEAF et NAVY ; texte INK sur toutes les autres.
 */
export const INK = 'var(--ink)';
export const PAPER = 'var(--paper)';
export const SOFT = 'var(--soft)';

export const RED = 'var(--c-red)';
export const BLUE = 'var(--c-blue)';
export const VIOLET = 'var(--c-violet)';
export const LEAF = 'var(--c-leaf)';
export const NAVY = 'var(--c-navy)';

export const YELLOW = 'var(--c-yellow)';
export const ORANGE = 'var(--c-orange)';
export const SALMON = 'var(--c-salmon)';
export const PINK = 'var(--c-pink)';
export const LAVENDER = 'var(--c-lavender)';
export const PERIWINKLE = 'var(--c-periwinkle)';
export const CYAN = 'var(--c-cyan)';
export const MINT = 'var(--c-mint)';
export const GREEN = 'var(--c-green)';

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

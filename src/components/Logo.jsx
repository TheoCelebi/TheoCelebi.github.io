/**
 * Logo « cartouche » : les initiales TC dans un bloc penché, comme les titres du site,
 * avec une ombre à la couleur d'accent de la page. Les lettres sont tracées d'après la
 * police Anton. Même dessin dans public/favicon.svg.
 */
export default function Logo({ size = 40, title, className = '' }) {
  return (
    <svg
      className={`logo ${className}`}
      width={size}
      height={size}
      viewBox="0 0 100 100"
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      focusable="false"
    >
      <path className="logo-shadow" d="M12 22L98 16V92L12 98Z" fill="var(--accent)" />
      <g className="logo-block">
        <path d="M2 10L88 4V80L2 86Z" fill="currentColor" />
        <path
          d="M33.1 78.5L20 79.4L20 26.6L12.3 27.2L12.3 14.6L40.9 12.6L40.9 25.2L33.1 25.7L33.1 78.5M61.2 77.1L61.2 77.1Q54.1 77.6 49.8 73.5Q45.5 69.4 45.5 61.4L45.5 61.4L45.5 31.3Q45.5 21.8 49.3 16.5Q53 11.2 61.5 10.6L61.5 10.6Q66.2 10.3 69.8 11.7Q73.4 13.2 75.5 16.4Q77.6 19.7 77.6 24.8L77.6 24.8L77.6 36.1L64.6 37L64.6 27.4Q64.6 24.4 63.8 23.5Q63.1 22.5 61.5 22.6L61.5 22.6Q59.7 22.7 59.1 24.1Q58.5 25.5 58.5 27.7L58.5 27.7L58.5 60.4Q58.5 63.1 59.2 64.1Q60 65.2 61.5 65.1L61.5 65.1Q63.2 65 63.9 63.5Q64.6 62.1 64.6 59.9L64.6 59.9L64.6 48.2L77.7 47.2L77.7 59.6Q77.7 68.2 73.4 72.4Q69 76.6 61.2 77.1"
          fill="var(--paper)"
        />
      </g>
    </svg>
  );
}

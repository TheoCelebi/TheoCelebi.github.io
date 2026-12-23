/**
 * Logo « planche » : trois cases de manga. Les gouttières, l'espace blanc entre les cases,
 * dessinent le T de Théo. La troisième case prend la couleur d'accent de la page.
 * Même dessin dans public/favicon.svg.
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
      <path className="logo-case logo-top" d="M5 5H95V27L5 36Z" fill="currentColor" />
      <path className="logo-case logo-left" d="M5 49L43 45.2L38 95H5Z" fill="currentColor" />
      <path className="logo-case logo-right" d="M57 43.8L95 40V95H52Z" fill="var(--accent)" />
    </svg>
  );
}

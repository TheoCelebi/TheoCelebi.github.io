import { createContext, useCallback, useContext, useEffect, useLayoutEffect, useMemo, useState } from 'react';

const ThemeContext = createContext(null);

const THEME_COLORS = { light: '#ffffff', dark: '#12100e' };

// Clé réservée aux choix explicites (l'ancienne clé « theme » était écrite sans action du visiteur).
const STORAGE_KEY = 'theme-choice';

function readStoredTheme() {
  try {
    return localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

function readInitialTheme() {
  // Le script de index.html a déjà posé data-theme avant le premier affichage.
  return document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
}

export function ThemeProvider({ children }) {
  // Vide au premier rendu : le HTML généré à la compilation ne connaît pas le thème du visiteur.
  const [current, setTheme] = useState(null);
  const theme = current ?? 'light';

  useLayoutEffect(() => setTheme(readInitialTheme()), []);

  // useLayoutEffect : l'attribut est en place avant les effets qui lisent les couleurs du thème.
  useLayoutEffect(() => {
    if (current) {
      document.documentElement.dataset.theme = current;
      document.querySelector('meta[name="theme-color"]')?.setAttribute('content', THEME_COLORS[current]);
    }
  }, [current]);

  // Tant que le visiteur n'a pas choisi de thème, le site suit le réglage du système.
  useEffect(() => {
    const system = window.matchMedia('(prefers-color-scheme: dark)');
    const onChange = (event) => {
      if (!readStoredTheme()) {
        setTheme(event.matches ? 'dark' : 'light');
      }
    };
    system.addEventListener('change', onChange);
    return () => system.removeEventListener('change', onChange);
  }, []);

  const toggleTheme = useCallback(() => {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Stockage indisponible (navigation privée) : le choix vaut pour la visite en cours.
    }
  }, [theme]);

  const value = useMemo(() => ({ theme, toggleTheme }), [theme, toggleTheme]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme doit être utilisé dans un ThemeProvider');
  }
  return context;
}

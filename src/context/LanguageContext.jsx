import { createContext, useCallback, useContext, useEffect, useMemo } from 'react';

const LanguageContext = createContext(null);

const NBSP = '\u00a0';

/** Espaces insécables du français : un signe double ou un guillemet ne passe jamais seul à la ligne. */
function frenchSpacing(text) {
  return text.replace(/ ([:;?!»])/g, `${NBSP}$1`).replace(/« /g, `«${NBSP}`);
}

/** Traduit une valeur de contenu : { fr, en } renvoie le texte de la langue, toute autre valeur est inchangée. */
export function translate(value, lang) {
  if (value && typeof value === 'object' && 'fr' in value) {
    const text = value[lang] ?? value.fr;
    return lang === 'fr' && typeof text === 'string' ? frenchSpacing(text) : text;
  }
  return value;
}

/** La langue vient de l'adresse de la page : /en/… pour l'anglais, le français sinon. */
export function LanguageProvider({ lang, children }) {
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const t = useCallback((value) => translate(value, lang), [lang]);
  const value = useMemo(() => ({ lang, t }), [lang, t]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

/** Retient la langue choisie : l'accueil y renvoie à la prochaine visite. */
export function rememberLang(lang) {
  try {
    localStorage.setItem('lang', lang);
  } catch {
    // Stockage indisponible : le choix vaut pour la visite en cours.
  }
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage doit être utilisé dans un LanguageProvider');
  }
  return context;
}

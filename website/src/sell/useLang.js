import { useEffect, useState } from 'react';

const KEY = 'mz_starter_lang';
const kept = () => { try { return localStorage.getItem(KEY) === 'en' ? 1 : 0; } catch { return 0; } };

/** The page's language, kept for next time and shared by every app's page: [0 Tamil or 1 English, set, t]. */
export default function useLang() {
  const [lang, setLang] = useState(kept);
  useEffect(() => { document.documentElement.lang = lang ? 'en' : 'ta'; try { localStorage.setItem(KEY, lang ? 'en' : 'ta'); } catch { /* private window */ } }, [lang]);
  return [lang, setLang, (w) => w[lang]];
}

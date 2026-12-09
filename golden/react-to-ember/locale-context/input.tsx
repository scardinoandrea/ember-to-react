import { createContext, useContext, useState, type ReactNode } from 'react';

type Locale = { lang: string; setLang: (lang: string) => void };

const LocaleContext = createContext<Locale>({ lang: 'en', setLang: () => {} });

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState('en');
  return <LocaleContext value={{ lang, setLang }}>{children}</LocaleContext>;
}

export function LanguagePicker() {
  const { lang, setLang } = useContext(LocaleContext);
  return (
    <select aria-label="Language" value={lang} onChange={(e) => setLang(e.target.value)}>
      <option value="en">English</option>
      <option value="it">Italiano</option>
    </select>
  );
}

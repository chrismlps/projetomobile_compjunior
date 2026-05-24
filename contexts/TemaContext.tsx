import { createContext, useContext, useState, ReactNode } from 'react';
import { coresDark, coresLight } from '../constants/cores';

type TemaContextType = {
  isDark: boolean;
  cores: typeof coresDark;
  toggleTema: () => void;
}

const TemaContext = createContext<TemaContextType>({
  isDark: true,
  cores: coresDark,
  toggleTema: () => {},
});

export function TemaProvider({ children }: { children: ReactNode }) {
  const [isDark, setIsDark] = useState(true);

  function toggleTema() {
    setIsDark((prev) => !prev);
  }

  const cores = isDark ? coresDark : coresLight;

  return (
    <TemaContext.Provider value={{ isDark, cores, toggleTema }}>
      {children}
    </TemaContext.Provider>
  );
}

export function useTema() {
  return useContext(TemaContext);
}
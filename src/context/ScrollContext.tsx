import { createContext, ReactNode, useContext, useRef } from 'react';
import { LayoutChangeEvent } from 'react-native';

// La liste des sections vers lesquelles on peut naviguer
export type SectionId = 'accueil' | 'formations' | 'france' | 'apropos' | 'faq' | 'contact';

type ScrollContextType = {
  scrollRef: React.RefObject<any>;
  registerSection: (id: SectionId) => (e: LayoutChangeEvent) => void;
  scrollTo: (id: SectionId) => void;
};

const ScrollContext = createContext<ScrollContextType | null>(null);

export function ScrollProvider({ children }: { children: ReactNode }) {
  // Référence vers le ScrollView de la page
  const scrollRef = useRef<any>(null);
  // Position verticale de chaque section
  const positions = useRef<Partial<Record<SectionId, number>>>({});

  // Appelé par chaque section quand elle s'affiche : on note sa position
  const registerSection = (id: SectionId) => (e: LayoutChangeEvent) => {
    positions.current[id] = e.nativeEvent.layout.y;
  };

  // Fait défiler la page jusqu'à la section demandée
  const scrollTo = (id: SectionId) => {
    const y = positions.current[id] ?? 0;
    scrollRef.current?.scrollTo({ y, animated: true });
  };

  return (
    <ScrollContext.Provider value={{ scrollRef, registerSection, scrollTo }}>
      {children}
    </ScrollContext.Provider>
  );
}

// Raccourci pour utiliser la navigation dans n'importe quel composant
export function useScroll() {
  const ctx = useContext(ScrollContext);
  if (!ctx) throw new Error('useScroll doit être utilisé dans un ScrollProvider');
  return ctx;
}
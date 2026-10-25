import { usePathname, useRouter } from 'expo-router';
import { createContext, ReactNode, useContext, useRef } from 'react';
import { LayoutChangeEvent } from 'react-native';

export type SectionId = 'accueil' | 'formations' | 'france' | 'apropos' | 'faq' | 'contact';

type ScrollContextType = {
  scrollRef: React.RefObject<any>;
  registerSection: (id: SectionId) => (e: LayoutChangeEvent) => void;
  scrollTo: (id: SectionId) => void;
};

const ScrollContext = createContext<ScrollContextType | null>(null);

export function ScrollProvider({ children }: { children: ReactNode }) {
  const scrollRef = useRef<any>(null);
  const positions = useRef<Partial<Record<SectionId, number>>>({});
  // Section à atteindre après un retour sur la page d'accueil
  const enAttente = useRef<SectionId | null>(null);

  const pathname = usePathname();
  const router = useRouter();

  const defiler = (id: SectionId) => {
    scrollRef.current?.scrollTo({ y: positions.current[id] ?? 0, animated: true });
  };

  // Chaque section note sa position quand elle s'affiche
  const registerSection = (id: SectionId) => (e: LayoutChangeEvent) => {
    positions.current[id] = e.nativeEvent.layout.y;

    // Si on attendait cette section (on vient d'une autre page), on y va
    if (enAttente.current === id) {
      enAttente.current = null;
      setTimeout(() => defiler(id), 50);
    }
  };

  const scrollTo = (id: SectionId) => {
    // Pas sur la page d'accueil : on y retourne et on retient la section
    if (pathname !== '/') {
      enAttente.current = id;
      router.push('/');
      return;
    }
    defiler(id);
  };

  return (
    <ScrollContext.Provider value={{ scrollRef, registerSection, scrollTo }}>
      {children}
    </ScrollContext.Provider>
  );
}

export function useScroll() {
  const ctx = useContext(ScrollContext);
  if (!ctx) throw new Error('useScroll doit être utilisé dans un ScrollProvider');
  return ctx;
}
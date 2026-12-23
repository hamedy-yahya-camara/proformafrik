import { Slot, usePathname } from 'expo-router';
import { useEffect } from 'react';
import { View } from 'react-native';
import Header from '../components/Header';
import WhatsAppButton from '../components/WhatsAppButton';
import { ScrollProvider } from '../context/ScrollContext';
import { FORMATIONS } from '../data/formations';

const TITRE_SITE = 'ProformAfrik – Formations certifiantes en ligne & études en France';

// Titre de l'onglet selon la page affichée
function titrePage(chemin: string) {
  if (chemin === '/catalogue') return 'Catalogue des formations – ProformAfrik';
  if (chemin.startsWith('/formation/')) {
    const f = FORMATIONS.find((x) => x.id === chemin.split('/')[2]);
    if (f) return `${f.title} – Formation ProformAfrik`;
  }
  if (chemin === '/') return TITRE_SITE;
  return 'Page introuvable – ProformAfrik';
}

export default function RootLayout() {
  const chemin = usePathname();

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.lang = 'fr';
      document.title = titrePage(chemin);
    }
  }, [chemin]);

  return (
    <ScrollProvider>
      <View style={{ flex: 1 }}>
        <Header />
        <Slot />
        <WhatsAppButton />
      </View>
    </ScrollProvider>
  );
}
import { Slot } from 'expo-router';
import { useEffect } from 'react';
import { View } from 'react-native';
import Header from '../components/Header';
import WhatsAppButton from '../components/WhatsAppButton';
import { ScrollProvider } from '../context/ScrollContext';

export default function RootLayout() {
  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.lang = 'fr';
      document.title = 'ProformAfrik – Formations & accompagnement';
    }
  }, []);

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
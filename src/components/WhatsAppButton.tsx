import { FontAwesome } from '@expo/vector-icons';
import { Linking, Pressable, StyleSheet, useWindowDimensions } from 'react-native';
import { whatsappLink } from '../constants/contact';
import { layout } from '../constants/theme';

export default function WhatsAppButton() {
  const { width } = useWindowDimensions();
  const isMobile = width < layout.mobileBreakpoint;
  const ouvrir = () =>
    Linking.openURL(
      whatsappLink("Bonjour ProformAfrik, j'aimerais avoir des informations sur vos formations.")
    );

  return (
    <Pressable
      onPress={ouvrir}
      accessibilityLabel="Nous contacter sur WhatsApp"
      style={({ pressed }) => [
        styles.button,
        isMobile && styles.mobile,
        pressed && { transform: [{ scale: 0.95 }] },
      ]}
    >
      <FontAwesome name="whatsapp" size={isMobile ? 28 : 32} color="#FFFFFF" />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    position: 'absolute',
    right: 24,
    bottom: 24,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#25D366', // vert officiel WhatsApp
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000000',
    shadowOpacity: 0.25,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 6,
    zIndex: 100,
  },
  mobile: { right: 16, bottom: 16, width: 52, height: 52, borderRadius: 26 },
});
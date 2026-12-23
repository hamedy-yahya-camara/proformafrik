import { Linking, Pressable, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { contact, whatsappLink } from '../constants/contact';
import { colors, layout, stackItem } from '../constants/theme';
import { SectionId, useScroll } from '../context/ScrollContext';
import Button from './Button';
import Container from './Container';

const NAV: { label: string; id: SectionId }[] = [
  { label: 'Formations', id: 'formations' },
  { label: 'Études en France', id: 'france' },
  { label: 'À propos', id: 'apropos' },
  { label: 'FAQ', id: 'faq' },
];

// Lien du pied de page qui s'éclaircit et se souligne au survol
function FooterLink({ label, onPress }: { label: string; onPress: () => void }) {
  return (
    <Pressable onPress={onPress} style={{ alignSelf: 'flex-start' }}>
      {(state: any) => (
        <Text style={[styles.link, state.hovered && styles.linkHover]}>{label}</Text>
      )}
    </Pressable>
  );
}

export default function Footer() {
  const { width } = useWindowDimensions();
  const isMobile = width < layout.mobileBreakpoint;
  const { scrollTo } = useScroll();

  const ouvrirWhatsApp = () =>
    Linking.openURL(
      whatsappLink("Bonjour ProformAfrik, j'ai une question concernant vos services.")
    );
  const ouvrirEmail = () => Linking.openURL(`mailto:${contact.email}`);

  return (
    <View style={styles.footer}>
      <Container>
        {/* Bandeau WhatsApp */}
        <View style={styles.banner}>
          <View style={{ flexShrink: 1 }}>
            <Text style={styles.bannerTitle}>Vous avez des questions ?</Text>
            <Text style={styles.bannerText}>
              Un conseiller vous répond sous 48 h, du lundi au vendredi (10h – 19h, heure de Paris).
            </Text>
          </View>
          <Button label="Écrire sur WhatsApp" onPress={ouvrirWhatsApp} />
        </View>

        {/* 3 colonnes */}
        <View style={[styles.columns, { flexDirection: isMobile ? 'column' : 'row' }]}>
          <View style={[styles.col, isMobile && stackItem]}>
            <Text style={styles.logo}>
              Proform<Text style={{ color: colors.skyMid }}>Afrik</Text>
            </Text>
            <Text style={styles.text}>
              Une structure stratégique basée en France, dédiée à la réussite académique et
              professionnelle des talents africains et de la diaspora.
            </Text>
            <Text style={styles.text}>Basée en France, présente en Afrique, Europe et Canada.</Text>
          </View>

          <View style={[styles.col, isMobile && stackItem]}>
            <Text style={styles.colTitle}>Navigation</Text>
            {NAV.map((item) => (
              <FooterLink key={item.id} label={item.label} onPress={() => scrollTo(item.id)} />
            ))}
          </View>

          <View style={[styles.col, isMobile && stackItem]}>
            <Text style={styles.colTitle}>Contact</Text>
            <Text style={styles.text}>{contact.address}</Text>
            <FooterLink label={`${contact.phone} (WhatsApp)`} onPress={ouvrirWhatsApp} />
            <FooterLink label={contact.email} onPress={ouvrirEmail} />
          </View>
        </View>

        {/* Copyright */}
        <View style={styles.bottom}>
          <Text style={styles.copyright}>
            © {new Date().getFullYear()} ProformAfrik – Tous droits réservés
          </Text>
        </View>
      </Container>
    </View>
  );
}

const styles = StyleSheet.create({
  footer: { backgroundColor: colors.ink, paddingTop: 64, paddingBottom: 32 },
  banner: {
    backgroundColor: colors.sky,
    borderRadius: 24,
    padding: 32,
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 20,
    marginBottom: 48,
  },
  bannerTitle: { fontSize: 26, fontWeight: '800', color: colors.ink },
  bannerText: { fontSize: 16, color: colors.muted, marginTop: 4 },
  columns: { gap: 32 },
  col: { flex: 1, gap: 10 },
  logo: { fontSize: 22, fontWeight: '800', color: colors.white },
  colTitle: { fontSize: 16, fontWeight: '700', color: colors.white, marginBottom: 4 },
  text: { fontSize: 15, lineHeight: 24, color: '#C7DCEC' },
  link: { fontSize: 15, lineHeight: 24, color: '#C7DCEC' },
  linkHover: { color: colors.white, textDecorationLine: 'underline' },
  bottom: {
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.12)',
    marginTop: 40,
    paddingTop: 20,
  },
  copyright: { fontSize: 13, color: '#9FB8CC' },
});
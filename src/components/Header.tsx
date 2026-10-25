import { useState } from 'react';
import { Pressable, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { colors, layout } from '../constants/theme';
import { SectionId, useScroll } from '../context/ScrollContext';
import Container from './Container';

const LINKS: { label: string; id: SectionId }[] = [
  { label: 'Formations', id: 'formations' },
  { label: 'Études en France', id: 'france' },
  { label: 'À propos', id: 'apropos' },
  { label: 'FAQ', id: 'faq' },
  { label: 'Contact', id: 'contact' },
];

export default function Header() {
  const { width } = useWindowDimensions();
  const isMobile = width < layout.mobileBreakpoint;
  const [menuOpen, setMenuOpen] = useState(false);
  const { scrollTo } = useScroll();

  // Navigue vers une section et referme le menu mobile
  const goTo = (id: SectionId) => {
    setMenuOpen(false);
    scrollTo(id);
  };

  return (
    <View style={styles.header}>
      <Container style={styles.row}>
        {/* Logo : retour en haut */}
        <Pressable style={styles.logo} onPress={() => goTo('accueil')}>
          <View style={styles.logoIcon}>
            <Text style={styles.logoLetter}>P</Text>
          </View>
          <Text style={styles.logoText}>
            Proform<Text style={{ color: colors.primary }}>Afrik</Text>
          </Text>
        </Pressable>

        {isMobile ? (
          <Pressable
            onPress={() => setMenuOpen(!menuOpen)}
            style={styles.burger}
            accessibilityLabel="Ouvrir le menu"
          >
            <View style={styles.bar} />
            <View style={styles.bar} />
            <View style={styles.bar} />
          </Pressable>
        ) : (
          <View style={styles.nav}>
            {LINKS.map((link) => (
              <Pressable key={link.id} onPress={() => goTo(link.id)}>
                <Text style={styles.link}>{link.label}</Text>
              </Pressable>
            ))}
            <Pressable style={styles.cta} onPress={() => goTo('contact')}>
              <Text style={styles.ctaText}>Commencer mon projet</Text>
            </Pressable>
          </View>
        )}
      </Container>

      {isMobile && menuOpen && (
        <View style={styles.mobileMenu}>
          {LINKS.map((link) => (
            <Pressable key={link.id} style={styles.mobileLink} onPress={() => goTo(link.id)}>
              <Text style={styles.link}>{link.label}</Text>
            </Pressable>
          ))}
          <Pressable style={[styles.cta, { margin: 24 }]} onPress={() => goTo('contact')}>
            <Text style={[styles.ctaText, { textAlign: 'center' }]}>Commencer mon projet</Text>
          </Pressable>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  header: { backgroundColor: colors.white, borderBottomWidth: 1, borderBottomColor: colors.sky },
  row: { height: 72, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  logo: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  logoIcon: {
    width: 38,
    height: 38,
    borderRadius: 10,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoLetter: { color: colors.white, fontWeight: '800', fontSize: 18 },
  logoText: { fontSize: 22, fontWeight: '800', color: colors.ink },
  nav: { flexDirection: 'row', alignItems: 'center', gap: 28 },
  link: { fontSize: 15, fontWeight: '500', color: colors.ink },
  cta: { backgroundColor: colors.primary, paddingVertical: 12, paddingHorizontal: 22, borderRadius: 999 },
  ctaText: { color: colors.white, fontWeight: '700', fontSize: 15 },
  burger: {
    width: 44,
    height: 44,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: colors.sky,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },
  bar: { width: 20, height: 2, borderRadius: 2, backgroundColor: colors.ink },
  mobileMenu: { borderTopWidth: 1, borderTopColor: colors.sky },
  mobileLink: { paddingVertical: 16, paddingHorizontal: 24, borderBottomWidth: 1, borderBottomColor: colors.sky },
});
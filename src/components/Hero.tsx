import { Image, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { colors, layout } from '../constants/theme';
import { useScroll } from '../context/ScrollContext';
import Button from './Button';
import Container from './Container';

const STATS = [
  { value: '+60', label: 'étudiants accompagnés' },
  { value: '100 %', label: 'en ligne' },
  { value: 'FR · AF', label: 'France – Afrique' },
];

export default function Hero() {
  const { width } = useWindowDimensions();
  const isMobile = width < layout.mobileBreakpoint;
  const { scrollTo } = useScroll();

  return (
    <View style={styles.section}>
      <Container style={[styles.grid, { flexDirection: isMobile ? 'column' : 'row' }]}>
        {/* Colonne texte */}
        <View style={styles.textCol}>
          <Text style={styles.badge}>Étude · Installation · Évolution professionnelle</Text>

          <Text style={[styles.title, isMobile && styles.titleMobile]}>
            Votre réussite <Text style={{ color: colors.primary }}>internationale</Text> commence ici
          </Text>

          <Text style={styles.text}>
            Formations professionnelles certifiantes, 100 % en ligne, et accompagnement
            stratégique pour les talents africains et de la diaspora.
          </Text>

          <View style={[styles.buttons, isMobile && { flexDirection: 'column' }]}>
            <Button label="Commencer votre projet" onPress={() => scrollTo('contact')} />
            <Button
              label="Voir les formations"
              variant="outline"
              onPress={() => scrollTo('formations')}
            />
          </View>

          <View style={styles.stats}>
            {STATS.map((s) => (
              <View key={s.label}>
                <Text style={styles.statValue}>{s.value}</Text>
                <Text style={styles.statLabel}>{s.label}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Colonne image */}
        <View style={[styles.imageCol, { height: isMobile ? 300 : 460 }]}>
          <View style={styles.imageWrap}>
            <Image
              source={require('../../assets/images/proformafrik/hero.webp')}
              style={styles.image}
              resizeMode="cover"
              accessibilityLabel="Suruya MIKALA, fondatrice de ProformAfrik, accompagne une étudiante"
            />
          </View>

          {!isMobile && (
            <>
              <View style={[styles.floatCard, { right: -14, top: 36 }]}>
                <Text style={styles.floatSmall}>Certificat</Text>
                <Text style={styles.floatBold}>ProformAfrik reconnu</Text>
              </View>
              <View style={[styles.floatCard, { left: -20, bottom: 36 }]}>
                <Text style={styles.floatBold}>✓ Dossier Campus France validé</Text>
                <Text style={styles.floatSmall}>Roxy, Côte d'Ivoire</Text>
              </View>
            </>
          )}
        </View>
      </Container>
    </View>
  );
}

const styles = StyleSheet.create({
  section: { backgroundColor: colors.skyLight, paddingVertical: 72 },
  grid: { gap: 56, alignItems: 'center' },
  textCol: { flex: 1, gap: 22, width: '100%' },
  badge: {
    alignSelf: 'flex-start',
    backgroundColor: colors.sky,
    color: colors.primaryDark,
    fontSize: 13,
    fontWeight: '700',
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 999,
    overflow: 'hidden',
  },
  title: {
    fontSize: 58,
    lineHeight: 62,
    fontWeight: '800',
    letterSpacing: -2,
    color: colors.ink,
  },
  titleMobile: { fontSize: 38, lineHeight: 42, letterSpacing: -1 },
  text: { fontSize: 18, lineHeight: 28, color: colors.muted, maxWidth: 520 },
  buttons: { flexDirection: 'row', gap: 12, flexWrap: 'wrap' },
  stats: { flexDirection: 'row', gap: 28, flexWrap: 'wrap', marginTop: 8 },
  statValue: { fontSize: 28, fontWeight: '800', color: colors.ink },
  statLabel: { fontSize: 14, color: colors.muted },
  imageCol: { flex: 1, width: '100%', position: 'relative' },
  imageWrap: {
    flex: 1,
    borderRadius: 32,
    overflow: 'hidden',
    backgroundColor: colors.skyMid,
  },
  image: { width: '100%', height: '100%' },
  floatCard: {
    position: 'absolute',
    backgroundColor: colors.white,
    borderRadius: 18,
    paddingVertical: 14,
    paddingHorizontal: 18,
    shadowColor: colors.ink,
    shadowOpacity: 0.12,
    shadowRadius: 24,
    shadowOffset: { width: 0, height: 10 },
  },
  floatSmall: { fontSize: 13, color: colors.muted },
  floatBold: { fontSize: 15, fontWeight: '700', color: colors.ink },
});
import { Ionicons } from '@expo/vector-icons';
import { useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { colors, layout, stackItem } from '../constants/theme';
import { TEMOIGNAGES } from '../data/temoignages';
import Container from './Container';

export default function APropos() {
  const { width } = useWindowDimensions();
  const isMobile = width < layout.mobileBreakpoint;

  // Numéro du témoignage affiché
  const [index, setIndex] = useState(0);
  const total = TEMOIGNAGES.length;
  const temoignage = TEMOIGNAGES[index];

  const suivant = () => setIndex((i) => (i + 1) % total);
  const precedent = () => setIndex((i) => (i - 1 + total) % total);

  // Défilement automatique toutes les 6 secondes
  useEffect(() => {
    const timer = setInterval(suivant, 6000);
    return () => clearInterval(timer); // on arrête le minuteur quand le composant disparaît
  }, [index]);

  return (
    <View style={styles.section}>
      <Container style={[styles.row, { flexDirection: isMobile ? 'column' : 'row' }]}>
        {/* Carte fondatrice */}
        <View style={[styles.card, styles.founderCard, isMobile && stackItem]}>
          <View style={styles.founderHead}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>[Photo]</Text>
            </View>
            <View>
              <Text style={styles.name}>Suruya MIKALA</Text>
              <Text style={styles.role}>Fondatrice de ProformAfrik</Text>
            </View>
          </View>

          <Text style={styles.quote}>
            « Le talent existe. Le cadre stratégique fait la différence. »
          </Text>

          <Text style={styles.text}>
            Ayant moi-même traversé ces démarches, j'ai compris qu'un cadre structuré change
            tout. Ma mission : vous rendre compétent, autonome et prêt à réussir durablement.
          </Text>
        </View>

        {/* Carte témoignages (carrousel) */}
        <View style={[styles.card, styles.testimonialCard, isMobile && stackItem]}>
          <View style={styles.testimonialHead}>
            <Text style={styles.eyebrow}>TÉMOIGNAGES</Text>
            {temoignage.exemple && <Text style={styles.exempleBadge}>EXEMPLE</Text>}
          </View>

          <Text style={styles.testimonial}>« {temoignage.texte} »</Text>
          <Text style={styles.author}>
            — {temoignage.nom}, {temoignage.pays}
          </Text>

          {/* Navigation : flèches + points */}
          <View style={styles.nav}>
            <View style={styles.dots}>
              {TEMOIGNAGES.map((_, i) => (
                <Pressable
                  key={i}
                  onPress={() => setIndex(i)}
                  accessibilityLabel={`Témoignage ${i + 1}`}
                  style={[styles.dot, i === index && styles.dotActive]}
                />
              ))}
            </View>

            <View style={styles.arrows}>
              <Pressable
                onPress={precedent}
                accessibilityLabel="Témoignage précédent"
                style={(state: any) => [styles.arrow, state.hovered && styles.arrowHover]}
              >
                <Ionicons name="chevron-back" size={20} color={colors.white} />
              </Pressable>
              <Pressable
                onPress={suivant}
                accessibilityLabel="Témoignage suivant"
                style={(state: any) => [styles.arrow, state.hovered && styles.arrowHover]}
              >
                <Ionicons name="chevron-forward" size={20} color={colors.white} />
              </Pressable>
            </View>
          </View>
        </View>
      </Container>
    </View>
  );
}

const styles = StyleSheet.create({
  section: { backgroundColor: colors.skyLight, paddingVertical: 80 },
  row: { gap: 32 },
  card: { flex: 1, borderRadius: 24, padding: 36, gap: 18 },

  founderCard: { backgroundColor: colors.white },
  founderHead: { flexDirection: 'row', alignItems: 'center', gap: 16 },
  avatar: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: colors.skyMid,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: { color: colors.primaryDark, fontSize: 12, fontWeight: '600' },
  name: { fontSize: 20, fontWeight: '800', color: colors.ink },
  role: { fontSize: 14, color: colors.muted },
  quote: { fontSize: 22, lineHeight: 30, fontWeight: '700', color: colors.ink },
  text: { fontSize: 16, lineHeight: 26, color: colors.muted },

  testimonialCard: { backgroundColor: colors.primary, minHeight: 340 },
  testimonialHead: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  eyebrow: { fontSize: 13, fontWeight: '700', letterSpacing: 1.5, color: colors.sky },
  exempleBadge: {
    backgroundColor: '#FDE68A', // jaune : bien visible, pour ne pas l'oublier
    color: '#78350F',
    fontSize: 11,
    fontWeight: '800',
    paddingVertical: 3,
    paddingHorizontal: 8,
    borderRadius: 6,
    overflow: 'hidden',
  },
  testimonial: { fontSize: 20, lineHeight: 31, fontWeight: '600', color: colors.white },
  author: { fontSize: 16, fontWeight: '700', color: colors.white },

  nav: {
    marginTop: 'auto',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  dots: { flexDirection: 'row', gap: 8 },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: 'rgba(255,255,255,0.35)',
  },
  dotActive: { width: 26, backgroundColor: colors.white },
  arrows: { flexDirection: 'row', gap: 10 },
  arrow: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 1.5,
    borderColor: 'rgba(255,255,255,0.5)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  arrowHover: { backgroundColor: 'rgba(255,255,255,0.15)', borderColor: colors.white },
});
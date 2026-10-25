import { Pressable, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { colors, layout } from '../constants/theme';
import Container from './Container';

export default function APropos() {
  const { width } = useWindowDimensions();
  const isMobile = width < layout.mobileBreakpoint;

  return (
    <View style={styles.section}>
      <Container style={[styles.row, { flexDirection: isMobile ? 'column' : 'row' }]}>
        {/* Carte fondatrice */}
        <View style={[styles.card, styles.founderCard]}>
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

        {/* Carte témoignage */}
        <View style={[styles.card, styles.testimonialCard]}>
          <Text style={styles.eyebrow}>TÉMOIGNAGE · ÉTUDIANTE ADMISE EN FRANCE</Text>

          <Text style={styles.testimonial}>
            « Grâce à ProformAfrik, j'ai clarifié mon projet d'étude, renforcé mon argumentaire
            et préparé mon entretien Campus France avec confiance. Aujourd'hui, mon projet est
            validé. »
          </Text>

          <Text style={styles.author}>— Roxy, Côte d'Ivoire</Text>

          <Pressable style={styles.reviewsLink}>
            <Text style={styles.reviewsText}>Voir tous les avis Google →</Text>
          </Pressable>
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

  testimonialCard: { backgroundColor: colors.primary },
  eyebrow: { fontSize: 13, fontWeight: '700', letterSpacing: 1.5, color: colors.sky },
  testimonial: { fontSize: 21, lineHeight: 32, fontWeight: '600', color: colors.white },
  author: { fontSize: 16, fontWeight: '700', color: colors.white },
  reviewsLink: {
    marginTop: 'auto',
    alignSelf: 'flex-start',
    borderBottomWidth: 2,
    borderBottomColor: colors.skyMid,
    paddingBottom: 2,
  },
  reviewsText: { color: colors.white, fontWeight: '700', fontSize: 16 },
});
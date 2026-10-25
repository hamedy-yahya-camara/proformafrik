import { useRouter } from 'expo-router';
import { Pressable, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { colors, layout } from '../constants/theme';
import { FORMATIONS } from '../data/formations';
import Container from './Container';
import FormationCard from './FormationCard';
import SectionTitle from './SectionTitle';

export default function Formations() {
  const { width } = useWindowDimensions();
  const isMobile = width < layout.mobileBreakpoint;
  const router = useRouter();

  // Seulement les formations mises en avant
  const misesEnAvant = FORMATIONS.filter((f) => f.featured);

  return (
    <View style={styles.section}>
      <Container>
        {/* Titre + lien catalogue */}
        <View style={styles.head}>
          <SectionTitle eyebrow="Nos formations" title="Des compétences concrètes et rentables" />
          <Pressable style={styles.catalogue} onPress={() => router.push('/catalogue')}>
            {(state: any) => (
              <Text style={[styles.catalogueText, state.hovered && styles.catalogueHover]}>
                Explorer le catalogue →
              </Text>
            )}
          </Pressable>
        </View>

        {/* Cartes */}
        <View style={[styles.row, { flexDirection: isMobile ? 'column' : 'row' }]}>
          {misesEnAvant.map((f) => (
            <FormationCard key={f.id} formation={f} style={{ flex: 1 }} />
          ))}
        </View>
      </Container>
    </View>
  );
}

const styles = StyleSheet.create({
  section: { backgroundColor: colors.skyLight, paddingVertical: 80 },
  head: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    gap: 16,
  },
  catalogue: { marginBottom: 36 },
  catalogueText: { color: colors.primary, fontWeight: '700', fontSize: 16 },
  catalogueHover: { textDecorationLine: 'underline' },
  row: { gap: 24 },
});
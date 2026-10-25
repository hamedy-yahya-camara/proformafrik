import { StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { colors, layout } from '../constants/theme';
import Container from './Container';

const ATOUTS = [
  {
    title: 'Formations certifiantes',
    text: 'Des parcours structurés, avec un certificat à chaque formation validée.',
  },
  {
    title: '100 % en ligne',
    text: "Flexible et accessible depuis l'Afrique comme depuis la diaspora.",
  },
  {
    title: 'Accompagnement humain',
    text: "Un suivi personnalisé et stratégique, du projet jusqu'à l'installation.",
  },
];

export default function Atouts() {
  const { width } = useWindowDimensions();
  const isMobile = width < layout.mobileBreakpoint;

  return (
    <View style={styles.section}>
      <Container style={[styles.row, { flexDirection: isMobile ? 'column' : 'row' }]}>
        {ATOUTS.map((a) => (
          <View key={a.title} style={styles.card}>
            {/* Emplacement de l'icône */}
            <View style={styles.icon} />
            <Text style={styles.title}>{a.title}</Text>
            <Text style={styles.text}>{a.text}</Text>
          </View>
        ))}
      </Container>
    </View>
  );
}

const styles = StyleSheet.create({
  section: { backgroundColor: colors.white, paddingTop: 40, paddingBottom: 80 },
  row: { gap: 20 },
  card: {
    flex: 1,
    backgroundColor: colors.skyLight,
    borderRadius: 20,
    padding: 28,
    gap: 10,
  },
  icon: { width: 32, height: 32, borderRadius: 8, backgroundColor: colors.sky },
  title: { fontSize: 19, fontWeight: '700', color: colors.ink },
  text: { fontSize: 15, lineHeight: 24, color: colors.muted },
});
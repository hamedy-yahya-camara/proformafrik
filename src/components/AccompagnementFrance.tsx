import { Linking, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { whatsappLink } from '../constants/contact';
import { colors, layout, stackItem } from '../constants/theme';
import Button from './Button';
import Container from './Container';
import SectionTitle from './SectionTitle';

const ETAPES = [
  'Orientation & choix de formation',
  'Dossier Campus France structuré et cohérent',
  "Préparation à l'entretien",
  'Projet professionnel aligné',
  "Suivi jusqu'à l'installation",
];

export default function AccompagnementFrance() {
  const { width } = useWindowDimensions();
  const isMobile = width < layout.mobileBreakpoint;

  const demarrer = () =>
    Linking.openURL(
      whatsappLink(
        "Bonjour ProformAfrik, je souhaite être accompagné(e) pour mon projet d'études en France (orientation, Campus France, visa). Pouvez-vous me dire comment démarrer ?"
      )
    );

  return (
    <View style={styles.section}>
      <Container style={[styles.grid, { flexDirection: isMobile ? 'column' : 'row' }]}>
        {/* Colonne texte */}
        <View style={[styles.textCol, isMobile && stackItem]}>
          <SectionTitle
            eyebrow="Études & installation en France"
            title="On vous accompagne jusqu'à votre installation"
          />
          <Text style={styles.text}>
            Un accompagnement stratégique pour construire un projet académique solide et
            réussir votre arrivée en France.
          </Text>
          <View style={{ alignSelf: 'flex-start', marginTop: 24 }}>
            <Button label="Structurer mon projet" onPress={demarrer} />
          </View>
        </View>

        {/* Colonne étapes */}
        <View style={[styles.list, isMobile && stackItem]}>
          {ETAPES.map((etape, index) => (
            <View key={etape} style={styles.step}>
              <View style={styles.number}>
                <Text style={styles.numberText}>{index + 1}</Text>
              </View>
              <Text style={styles.stepText}>{etape}</Text>
            </View>
          ))}
        </View>
      </Container>
    </View>
  );
}

const styles = StyleSheet.create({
  section: { backgroundColor: colors.white, paddingVertical: 80 },
  grid: { gap: 56, alignItems: 'center' },
  textCol: { flex: 1, width: '100%' },
  text: { fontSize: 17, lineHeight: 27, color: colors.muted, marginTop: -16 },
  list: { flex: 1, width: '100%', gap: 12 },
  step: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    backgroundColor: colors.skyLight,
    borderRadius: 16,
    paddingVertical: 18,
    paddingHorizontal: 20,
  },
  number: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  numberText: { color: colors.white, fontWeight: '800', fontSize: 15 },
  stepText: { flex: 1, fontSize: 16, fontWeight: '600', color: colors.ink },
});
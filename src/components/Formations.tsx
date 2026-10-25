import { Linking, Pressable, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { whatsappLink } from '../constants/contact';
import { colors, layout } from '../constants/theme';
import Button from './Button';
import Container from './Container';
import SectionTitle from './SectionTitle';

const FORMATIONS = [
  {
    image: "[Visuel projet d'études]",
    title: "Projet d'études & professionnel",
    text: 'Préparez un dossier Campus France solide, cohérent et stratégique.',
    tags: ['Choix de formation', 'Argumentaire', 'Entretien'],
  },
  {
    image: '[Visuel réseaux sociaux]',
    title: 'Communication digitale & Réseau',
    text: 'Apprenez à gérer du contenu et à animer une communauté rentable.',
    tags: ['Instagram / Facebook pro', 'Communauté', 'Performances'],
  },
  {
    image: '[Visuel formation en ligne]',
    title: 'Formations en ligne',
    text: 'Digital, entrepreneuriat, esthétique, communication, insertion professionnelle.',
    tags: ['À votre rythme', 'Certificat'],
  },
];

export default function Formations() {
  const { width } = useWindowDimensions();
  const isMobile = width < layout.mobileBreakpoint;

  // Ouvre WhatsApp avec le nom de la formation dans le message
  const sInscrire = (titre: string) =>
    Linking.openURL(
      whatsappLink(
        `Bonjour ProformAfrik, je souhaite m'inscrire à la formation « ${titre} ». Pouvez-vous m'envoyer plus d'informations ?`
      )
    );

  return (
    <View style={styles.section}>
      <Container>
        {/* Titre + lien catalogue */}
        <View style={styles.head}>
          <SectionTitle eyebrow="Nos formations" title="Des compétences concrètes et rentables" />
          <Pressable style={styles.catalogue}>
            <Text style={styles.catalogueText}>Explorer le catalogue →</Text>
          </Pressable>
        </View>

        {/* Cartes */}
        <View style={[styles.row, { flexDirection: isMobile ? 'column' : 'row' }]}>
          {FORMATIONS.map((f) => (
            <View key={f.title} style={styles.card}>
              <View style={styles.image}>
                <Text style={styles.imageText}>{f.image}</Text>
              </View>

              <Text style={styles.title}>{f.title}</Text>
              <Text style={styles.text}>{f.text}</Text>

              <View style={styles.tags}>
                {f.tags.map((t) => (
                  <Text key={t} style={styles.tag}>
                    {t}
                  </Text>
                ))}
              </View>

              <View style={styles.bottom}>
                <Button label="S'inscrire" onPress={() => sInscrire(f.title)} />
              </View>
            </View>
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
  row: { gap: 24 },
  card: {
    flex: 1,
    backgroundColor: colors.white,
    borderRadius: 24,
    padding: 28,
    gap: 14,
  },
  image: {
    height: 150,
    borderRadius: 16,
    backgroundColor: colors.sky,
    alignItems: 'center',
    justifyContent: 'center',
  },
  imageText: { color: colors.primaryDark, fontWeight: '600', fontSize: 14 },
  title: { fontSize: 21, fontWeight: '700', color: colors.ink },
  text: { fontSize: 15, lineHeight: 24, color: colors.muted },
  tags: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  tag: {
    backgroundColor: colors.skyLight,
    color: colors.primaryDark,
    fontSize: 13,
    fontWeight: '600',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 999,
    overflow: 'hidden',
  },
  bottom: { marginTop: 'auto', paddingTop: 6, alignSelf: 'flex-start' },
});
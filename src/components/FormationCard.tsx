import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Linking, Pressable, StyleProp, StyleSheet, Text, View, ViewStyle } from 'react-native';
import { whatsappLink } from '../constants/contact';
import { colors } from '../constants/theme';
import { Formation, NOM_CATEGORIE } from '../data/formations';
import Button from './Button';

type Props = { formation: Formation; style?: StyleProp<ViewStyle> };

export default function FormationCard({ formation, style }: Props) {
  const { visuel } = formation;
  const router = useRouter();
  const voirProgramme = () => router.push(`/formation/${formation.id}` as any);

  const sInscrire = () =>
    Linking.openURL(
      whatsappLink(
        `Bonjour ProformAfrik, je souhaite m'inscrire à la formation « ${formation.title} ». Pouvez-vous m'envoyer plus d'informations ?`
      )
    );

  const infosConnues = Boolean(formation.duree || formation.prix);

  return (
    <View style={[styles.card, style]}>
      {/* Visuel provisoire : grande icône sur fond coloré */}
      <View style={[styles.visuel, { backgroundColor: visuel.fond }]}>
        <View style={[styles.rond, styles.rondGrand, { backgroundColor: visuel.couleur }]} />
        <View style={[styles.rond, styles.rondPetit, { backgroundColor: visuel.couleur }]} />
        <View style={styles.iconBox}>
          <Ionicons name={visuel.icon as any} size={38} color={visuel.couleur} />
        </View>
      </View>

      <Text style={styles.categorie}>{NOM_CATEGORIE[formation.categorie]}</Text>
      <Text style={styles.title}>{formation.title}</Text>
      <Text style={styles.text}>{formation.text}</Text>

      <View style={styles.tags}>
        {formation.tags.map((t) => (
          <Text key={t} style={styles.tag}>
            {t}
          </Text>
        ))}
      </View>

      {/* Durée et prix : affichés seulement s'ils sont connus */}
      <View style={styles.infos}>
        {infosConnues ? (
          <>
            {formation.duree ? (
              <View style={styles.info}>
                <Ionicons name="time-outline" size={16} color={colors.muted} />
                <Text style={styles.infoText}>{formation.duree}</Text>
              </View>
            ) : null}
            {formation.prix ? (
              <View style={styles.info}>
                <Ionicons name="pricetag-outline" size={16} color={colors.muted} />
                <Text style={styles.infoText}>{formation.prix}</Text>
              </View>
            ) : null}
          </>
        ) : (
          <View style={styles.info}>
            <Ionicons name="chatbubble-ellipses-outline" size={16} color={colors.muted} />
            <Text style={styles.infoText}>Durée et tarif sur demande</Text>
          </View>
        )}
      </View>

      <View style={styles.bottom}>
        <Button label="S'inscrire" onPress={sInscrire} />
        <Pressable onPress={voirProgramme} style={styles.lien}>
          {(state: any) => (
            <Text style={[styles.lienText, state.hovered && { textDecorationLine: 'underline' }]}>
              Voir le programme →
            </Text>
          )}
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.white,
    borderRadius: 24,
    padding: 28,
    gap: 12,
  },
  visuel: {
    height: 150,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 4,
    overflow: 'hidden',
  },
  rond: { position: 'absolute', borderRadius: 999, opacity: 0.12 },
  rondGrand: { width: 180, height: 180, right: -50, top: -70 },
  rondPetit: { width: 90, height: 90, left: -25, bottom: -35 },
  iconBox: {
    width: 76,
    height: 76,
    borderRadius: 22,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: colors.ink,
    shadowOpacity: 0.08,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 6 },
  },
  categorie: {
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1,
    textTransform: 'uppercase',
    color: colors.primary,
  },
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
  infos: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 18,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: colors.sky,
  },
  info: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  infoText: { fontSize: 14, color: colors.muted },
  bottom: {
    marginTop: 'auto',
    paddingTop: 6,
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: 16,
  },
  lien: { paddingVertical: 8 },
  lienText: { color: colors.primary, fontWeight: '700', fontSize: 15 },
});

import { Ionicons } from '@expo/vector-icons';
import { Linking, StyleProp, StyleSheet, Text, View, ViewStyle } from 'react-native';
import { whatsappLink } from '../constants/contact';
import { colors } from '../constants/theme';
import { Formation, NOM_CATEGORIE } from '../data/formations';
import Button from './Button';

type Props = { formation: Formation; style?: StyleProp<ViewStyle> };

export default function FormationCard({ formation, style }: Props) {
  const sInscrire = () =>
    Linking.openURL(
      whatsappLink(
        `Bonjour ProformAfrik, je souhaite m'inscrire à la formation « ${formation.title} ». Pouvez-vous m'envoyer plus d'informations ?`
      )
    );

  return (
    <View style={[styles.card, style]}>
      <View style={styles.image}>
        <Text style={styles.imageText}>{formation.image}</Text>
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

      {/* Durée et prix */}
      <View style={styles.infos}>
        <View style={styles.info}>
          <Ionicons name="time-outline" size={16} color={colors.muted} />
          <Text style={styles.infoText}>{formation.duree}</Text>
        </View>
        <View style={styles.info}>
          <Ionicons name="pricetag-outline" size={16} color={colors.muted} />
          <Text style={styles.infoText}>{formation.prix}</Text>
        </View>
      </View>

      <View style={styles.bottom}>
        <Button label="S'inscrire" onPress={sInscrire} />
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
  image: {
    height: 150,
    borderRadius: 16,
    backgroundColor: colors.sky,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 4,
  },
  imageText: { color: colors.primaryDark, fontWeight: '600', fontSize: 14 },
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
  bottom: { marginTop: 'auto', paddingTop: 6, alignSelf: 'flex-start' },
});
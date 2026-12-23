import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Linking, Pressable, ScrollView, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import Button from '../../components/Button';
import Container from '../../components/Container';
import Footer from '../../components/Footer';
import { whatsappLink } from '../../constants/contact';
import { colors, layout } from '../../constants/theme';
import { FORMATIONS, NOM_CATEGORIE } from '../../data/formations';
import { COMMUN, PROGRAMMES } from '../../data/programmes';
import NotFound from '../+not-found';

export default function FormationDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { width } = useWindowDimensions();
  const isMobile = width < layout.mobileBreakpoint;

  const formation = FORMATIONS.find((f) => f.id === id);
  const programme = id ? PROGRAMMES[id] : undefined;
  if (!formation || !programme) return <NotFound />;

  const { visuel } = formation;

  const sInscrire = () =>
    Linking.openURL(
      whatsappLink(
        `Bonjour ProformAfrik, je souhaite m'inscrire à la formation « ${formation.title} ». Pouvez-vous m'envoyer plus d'informations ?`
      )
    );

  const tarif =
    formation.duree || formation.prix
      ? [formation.duree, formation.prix].filter(Boolean).join(' · ')
      : 'Tarif sur demande';

  return (
    <ScrollView style={{ flex: 1, backgroundColor: colors.white }}>
      {/* En-tête */}
      <View style={[styles.hero, { backgroundColor: visuel.fond }]}>
        <Container>
          <Pressable onPress={() => router.push('/catalogue')} style={styles.back}>
            {(state: any) => (
              <Text style={[styles.backText, state.hovered && { textDecorationLine: 'underline' }]}>
                ← Toutes les formations
              </Text>
            )}
          </Pressable>

          <View style={[styles.heroRow, { flexDirection: isMobile ? 'column' : 'row' }]}>
            <View style={styles.heroIcon}>
              <Ionicons name={visuel.icon as any} size={44} color={visuel.couleur} />
            </View>
            <View style={{ flex: 1, gap: 10 }}>
              <Text style={[styles.categorie, { color: visuel.couleur }]}>
                {NOM_CATEGORIE[formation.categorie]}
              </Text>
              <Text style={[styles.title, isMobile && { fontSize: 32, lineHeight: 38 }]}>
                {formation.title}
              </Text>
              <Text style={styles.objectif}>{programme.objectif}</Text>
            </View>
          </View>
        </Container>
      </View>

      <Container style={[styles.body, { flexDirection: isMobile ? 'column-reverse' : 'row' }]}>
        {/* Colonne principale : programme */}
        <View style={styles.main}>
          <Text style={styles.h2}>Programme</Text>
          <View style={styles.modules}>
            {programme.modules.map((m, i) => (
              <View key={m.titre} style={styles.module}>
                <View style={[styles.num, { backgroundColor: visuel.couleur }]}>
                  <Text style={styles.numText}>{i + 1}</Text>
                </View>
                <View style={{ flex: 1, gap: 4 }}>
                  <Text style={styles.moduleTitre}>{m.titre}</Text>
                  <Text style={styles.moduleTexte}>{m.contenu}</Text>
                </View>
              </View>
            ))}
          </View>

          {programme.pratique && <Bloc icon="camera-outline" titre="Pratique" texte={programme.pratique} />}
          <Bloc icon="videocam-outline" titre="Coaching" texte={programme.coaching} />
          <Bloc icon="trophy-outline" titre="Projet final" texte={programme.projetFinal} />

          {programme.avertissement && (
            <View style={styles.warning}>
              <Ionicons name="information-circle-outline" size={20} color={colors.primaryDark} />
              <Text style={styles.warningText}>{programme.avertissement}</Text>
            </View>
          )}
        </View>

        {/* Colonne latérale : infos pratiques + inscription */}
        <View style={[styles.side, !isMobile && { width: 360 }]}>
          <View style={styles.sideCard}>
            <Info icon="time-outline" label="Durée indicative" valeur={programme.dureeIndicative} />
            <Info icon="people-outline" label="Pour qui" valeur={programme.public} />
            <Info icon="checkmark-circle-outline" label="Prérequis" valeur={programme.prerequis} />
            <Info icon="pricetag-outline" label="Tarif" valeur={tarif} />
            <View style={{ marginTop: 8 }}>
              <Button label="S'inscrire sur WhatsApp" onPress={sInscrire} />
            </View>
          </View>

          <View style={styles.commun}>
            <Text style={styles.communTitre}>Inclus dans toutes nos formations</Text>
            {COMMUN.map((c) => (
              <View key={c.texte} style={styles.communLigne}>
                <Ionicons name={c.icon as any} size={18} color={colors.primary} />
                <Text style={styles.communTexte}>{c.texte}</Text>
              </View>
            ))}
          </View>
        </View>
      </Container>

      <Footer />
    </ScrollView>
  );
}

function Bloc({ icon, titre, texte }: { icon: string; titre: string; texte: string }) {
  return (
    <View style={styles.bloc}>
      <Ionicons name={icon as any} size={22} color={colors.primary} />
      <View style={{ flex: 1, gap: 4 }}>
        <Text style={styles.blocTitre}>{titre}</Text>
        <Text style={styles.moduleTexte}>{texte}</Text>
      </View>
    </View>
  );
}

function Info({ icon, label, valeur }: { icon: string; label: string; valeur: string }) {
  return (
    <View style={styles.info}>
      <Ionicons name={icon as any} size={20} color={colors.primary} />
      <View style={{ flex: 1 }}>
        <Text style={styles.infoLabel}>{label}</Text>
        <Text style={styles.infoValeur}>{valeur}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  hero: { paddingTop: 36, paddingBottom: 48 },
  back: { alignSelf: 'flex-start', marginBottom: 28 },
  backText: { color: colors.primary, fontWeight: '700', fontSize: 15 },
  heroRow: { gap: 28, alignItems: 'flex-start' },
  heroIcon: {
    width: 96,
    height: 96,
    borderRadius: 28,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  categorie: { fontSize: 13, fontWeight: '700', letterSpacing: 1.5, textTransform: 'uppercase' },
  title: { fontSize: 44, lineHeight: 50, fontWeight: '800', letterSpacing: -1, color: colors.ink },
  objectif: { fontSize: 18, lineHeight: 28, color: colors.muted, maxWidth: 680 },

  body: { paddingVertical: 56, gap: 40, alignItems: 'flex-start' },
  main: { flex: 1, width: '100%', gap: 16 },
  h2: { fontSize: 28, fontWeight: '800', color: colors.ink, marginBottom: 4 },
  modules: { gap: 12, marginBottom: 12 },
  module: {
    flexDirection: 'row',
    gap: 16,
    padding: 20,
    borderRadius: 16,
    backgroundColor: colors.skyLight,
  },
  num: { width: 34, height: 34, borderRadius: 17, alignItems: 'center', justifyContent: 'center' },
  numText: { color: colors.white, fontWeight: '800', fontSize: 15 },
  moduleTitre: { fontSize: 17, fontWeight: '700', color: colors.ink },
  moduleTexte: { fontSize: 15, lineHeight: 24, color: colors.muted },
  bloc: {
    flexDirection: 'row',
    gap: 14,
    padding: 20,
    borderRadius: 16,
    borderWidth: 1.5,
    borderColor: colors.sky,
  },
  blocTitre: { fontSize: 17, fontWeight: '700', color: colors.ink },
  warning: {
    flexDirection: 'row',
    gap: 10,
    padding: 16,
    borderRadius: 12,
    backgroundColor: colors.sky,
  },
  warningText: { flex: 1, fontSize: 14, lineHeight: 22, color: colors.primaryDark },

  side: { width: '100%', gap: 20 },
  sideCard: {
    padding: 24,
    borderRadius: 20,
    backgroundColor: colors.white,
    borderWidth: 1.5,
    borderColor: colors.sky,
    gap: 18,
    shadowColor: colors.ink,
    shadowOpacity: 0.06,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: 8 },
  },
  info: { flexDirection: 'row', gap: 12 },
  infoLabel: { fontSize: 13, fontWeight: '700', color: colors.muted, textTransform: 'uppercase', letterSpacing: 0.5 },
  infoValeur: { fontSize: 15, lineHeight: 22, color: colors.ink, marginTop: 2 },
  commun: { padding: 24, borderRadius: 20, backgroundColor: colors.skyLight, gap: 14 },
  communTitre: { fontSize: 16, fontWeight: '700', color: colors.ink },
  communLigne: { flexDirection: 'row', gap: 10 },
  communTexte: { flex: 1, fontSize: 14, lineHeight: 21, color: colors.muted },
});

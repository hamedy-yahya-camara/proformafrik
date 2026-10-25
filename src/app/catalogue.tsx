import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import Container from '../components/Container';
import Footer from '../components/Footer';
import FormationCard from '../components/FormationCard';
import SectionTitle from '../components/SectionTitle';
import { colors, layout } from '../constants/theme';
import { FILTRES, FORMATIONS, Filtre } from '../data/formations';

export default function Catalogue() {
  const { width } = useWindowDimensions();
  const isMobile = width < layout.mobileBreakpoint;
  const isTablet = width >= layout.mobileBreakpoint && width < 1024;
  const router = useRouter();

  const [filtre, setFiltre] = useState<Filtre>('tous');

  // Formations à afficher selon le filtre choisi
  const liste = filtre === 'tous' ? FORMATIONS : FORMATIONS.filter((f) => f.categorie === filtre);

  // Largeur d'une carte : 1 colonne sur mobile, 2 sur tablette, 3 sur ordinateur
  const largeurCarte = isMobile ? '100%' : isTablet ? '48.5%' : '31.5%';

  return (
    <ScrollView style={{ flex: 1, backgroundColor: colors.skyLight }}>
      {/* En-tête de la page */}
      <View style={styles.top}>
        <Container>
          <Pressable onPress={() => router.push('/')} style={styles.back}>
            {(state: any) => (
              <Text style={[styles.backText, state.hovered && { textDecorationLine: 'underline' }]}>
                ← Retour à l'accueil
              </Text>
            )}
          </Pressable>

          <SectionTitle eyebrow="Catalogue" title="Toutes nos formations" />
          <Text style={styles.intro}>
            Des formations certifiantes, 100 % en ligne, pour développer des compétences concrètes
            et rentables. Choisissez un domaine pour filtrer.
          </Text>

          {/* Filtres */}
          <View style={styles.filtres}>
            {FILTRES.map((f) => {
              const actif = f.id === filtre;
              return (
                <Pressable
                  key={f.id}
                  onPress={() => setFiltre(f.id)}
                  style={[styles.filtre, actif && styles.filtreActif]}
                >
                  <Text style={[styles.filtreText, actif && styles.filtreTextActif]}>{f.label}</Text>
                </Pressable>
              );
            })}
          </View>
        </Container>
      </View>

      {/* Grille des formations */}
      <Container style={styles.gridWrap}>
        <Text style={styles.count}>
          {liste.length} formation{liste.length > 1 ? 's' : ''}
        </Text>
        <View style={styles.grid}>
          {liste.map((f) => (
            <FormationCard key={f.id} formation={f} style={{ width: largeurCarte }} />
          ))}
        </View>
      </Container>

      <Footer />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  top: {
    backgroundColor: colors.white,
    paddingTop: 40,
    paddingBottom: 36,
    borderBottomWidth: 1,
    borderBottomColor: colors.sky,
  },
  back: { alignSelf: 'flex-start', marginBottom: 28 },
  backText: { color: colors.primary, fontWeight: '700', fontSize: 15 },
  intro: { fontSize: 17, lineHeight: 27, color: colors.muted, maxWidth: 640, marginTop: -16 },
  filtres: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginTop: 28 },
  filtre: {
    paddingVertical: 10,
    paddingHorizontal: 18,
    borderRadius: 999,
    borderWidth: 1.5,
    borderColor: colors.sky,
    backgroundColor: colors.white,
  },
  filtreActif: { backgroundColor: colors.primary, borderColor: colors.primary },
  filtreText: { fontSize: 15, fontWeight: '600', color: colors.ink },
  filtreTextActif: { color: colors.white },
  gridWrap: { paddingVertical: 48 },
  count: { fontSize: 15, color: colors.muted, marginBottom: 20 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 24 },
});
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors } from '../constants/theme';
import { CATEGORIES, FAQ, FaqCategorie } from '../data/faq';
import Container from './Container';
import SectionTitle from './SectionTitle';

export default function Faq() {
  // Catégorie affichée
  const [categorie, setCategorie] = useState<FaqCategorie>('formations');
  // Numéro de la question ouverte (null = toutes fermées)
  const [ouverte, setOuverte] = useState<number | null>(0);

  // On ne garde que les questions de la catégorie choisie
  const questions = FAQ.filter((item) => item.categorie === categorie);

  const changerCategorie = (id: FaqCategorie) => {
    setCategorie(id);
    setOuverte(0); // on ouvre la 1re question de la nouvelle catégorie
  };

  return (
    <View style={styles.section}>
      <Container style={{ maxWidth: 820 }}>
        <SectionTitle eyebrow="FAQ" title="Questions fréquentes" center />

        {/* Onglets des catégories */}
        <View style={styles.tabs}>
          {CATEGORIES.map((cat) => {
            const active = cat.id === categorie;
            return (
              <Pressable
                key={cat.id}
                onPress={() => changerCategorie(cat.id)}
                style={[styles.tab, active && styles.tabActive]}
              >
                <Text style={[styles.tabText, active && styles.tabTextActive]}>
                  {cat.label}
                </Text>
              </Pressable>
            );
          })}
        </View>

        {/* Questions de la catégorie */}
        <View style={styles.list}>
          {questions.map((item, index) => {
            const estOuverte = ouverte === index;
            return (
              <View key={item.question} style={[styles.item, estOuverte && styles.itemOpen]}>
                <Pressable
                  style={styles.questionRow}
                  onPress={() => setOuverte(estOuverte ? null : index)}
                >
                  <Text style={styles.question}>{item.question}</Text>
                  <Text style={styles.icon}>{estOuverte ? '−' : '+'}</Text>
                </Pressable>

                {estOuverte && <Text style={styles.reponse}>{item.reponse}</Text>}
              </View>
            );
          })}
        </View>
      </Container>
    </View>
  );
}

const styles = StyleSheet.create({
  section: { backgroundColor: colors.white, paddingVertical: 80 },
  tabs: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 10,
    marginBottom: 28,
  },
  tab: {
    paddingVertical: 10,
    paddingHorizontal: 18,
    borderRadius: 999,
    borderWidth: 1.5,
    borderColor: colors.sky,
    backgroundColor: colors.white,
  },
  tabActive: { backgroundColor: colors.primary, borderColor: colors.primary },
  tabText: { fontSize: 15, fontWeight: '600', color: colors.ink },
  tabTextActive: { color: colors.white },
  list: { gap: 12 },
  item: {
    borderWidth: 1.5,
    borderColor: colors.sky,
    borderRadius: 16,
    paddingVertical: 20,
    paddingHorizontal: 22,
  },
  itemOpen: { backgroundColor: colors.skyLight, borderColor: colors.skyMid },
  questionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 16,
  },
  question: { flex: 1, fontSize: 17, fontWeight: '700', color: colors.ink },
  icon: { fontSize: 24, fontWeight: '700', color: colors.primary },
  reponse: { marginTop: 10, fontSize: 15, lineHeight: 24, color: colors.muted },
});
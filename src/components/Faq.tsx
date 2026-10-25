import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors } from '../constants/theme';
import Container from './Container';
import SectionTitle from './SectionTitle';

const QUESTIONS = [
  {
    question: 'Comment suivre les formations ?',
    reponse: "Nos cours sont 100 % en ligne, accessibles depuis l'Afrique et la diaspora.",
  },
  {
    question: 'Recevrai-je un certificat ?',
    reponse: 'Oui, chaque formation validée donne droit à un certificat ProformAfrik reconnu.',
  },
  {
    question: 'Proposez-vous un accompagnement personnalisé ?',
    reponse: 'Oui, avec Diaspora Impact et nos coachings dédiés.',
  },
  {
    question: 'Quels moyens de paiement acceptez-vous ?',
    reponse: 'Mobile Money, cartes bancaires locales et internationales.',
  },
];

export default function Faq() {
  // Numéro de la question ouverte (0 = la première). null = toutes fermées.
  const [ouverte, setOuverte] = useState<number | null>(0);

  return (
    <View style={styles.section}>
      <Container style={{ maxWidth: 820 }}>
        <SectionTitle title="Questions fréquentes" center />

        <View style={styles.list}>
          {QUESTIONS.map((item, index) => {
            const estOuverte = ouverte === index;

            return (
              <View key={item.question} style={styles.item}>
                <Pressable
                  style={styles.questionRow}
                  // Si elle est déjà ouverte, on la ferme. Sinon on l'ouvre.
                  onPress={() => setOuverte(estOuverte ? null : index)}
                >
                  <Text style={styles.question}>{item.question}</Text>
                  <Text style={styles.icon}>{estOuverte ? '−' : '+'}</Text>
                </Pressable>

                {/* La réponse ne s'affiche que si la question est ouverte */}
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
  list: { gap: 12 },
  item: {
    borderWidth: 1.5,
    borderColor: colors.sky,
    borderRadius: 16,
    paddingVertical: 20,
    paddingHorizontal: 22,
  },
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
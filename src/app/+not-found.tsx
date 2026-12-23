import { View, Text, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import Container from '../components/Container';
import Button from '../components/Button';
import { colors } from '../constants/theme';

export default function NotFound() {
  const router = useRouter();

  return (
    <View style={styles.page}>
      <Container style={styles.content}>
        <View style={styles.icon}>
          <Ionicons name="compass-outline" size={40} color={colors.primary} />
        </View>

        <Text style={styles.code}>404</Text>
        <Text style={styles.title}>Cette page est introuvable</Text>
        <Text style={styles.text}>
          L'adresse que vous avez saisie n'existe pas ou a été déplacée. Pas d'inquiétude, voici
          de quoi reprendre votre parcours.
        </Text>

        <View style={styles.buttons}>
          <Button label="Retour à l'accueil" onPress={() => router.replace('/')} />
          <Button
            label="Voir le catalogue"
            variant="outline"
            onPress={() => router.replace('/catalogue')}
          />
        </View>
      </Container>
    </View>
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: colors.skyLight,
    justifyContent: 'center',
    paddingVertical: 80,
  },
  content: { alignItems: 'center', maxWidth: 640 },
  icon: {
    width: 80,
    height: 80,
    borderRadius: 24,
    backgroundColor: colors.sky,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
  },
  code: {
    fontSize: 72,
    lineHeight: 76,
    fontWeight: '800',
    letterSpacing: -2,
    color: colors.primary,
  },
  title: {
    fontSize: 30,
    fontWeight: '800',
    color: colors.ink,
    textAlign: 'center',
    marginTop: 8,
  },
  text: {
    fontSize: 17,
    lineHeight: 27,
    color: colors.muted,
    textAlign: 'center',
    marginTop: 12,
  },
  buttons: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 12,
    marginTop: 32,
  },
});

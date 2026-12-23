import { Ionicons } from '@expo/vector-icons';
import { Platform, Pressable, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { colors, layout, stackItem } from '../constants/theme';
import { useScroll } from '../context/ScrollContext';
import Container from './Container';
import SectionTitle from './SectionTitle';

const CARDS = [
  {
    icon: 'laptop-outline' as const,
    tag: 'FORMATIONS 100 % EN LIGNE',
    title: 'Je veux me former en ligne',
    text: 'Développez des compétences concrètes et rentables : digital, entrepreneuriat, esthétique, communication…',
    link: 'Découvrir les formations →',
    filled: false,
    target: 'formations' as const,
  },
  {
    icon: 'earth-outline' as const,
    tag: 'ACCOMPAGNEMENT FRANCE',
    title: 'Je veux étudier en France',
    text: 'Orientation, dossier Campus France, préparation entretien, visa, installation et intégration.',
    link: 'Commencer mon projet →',
    filled: true,
    target: 'france' as const,
  },
];

const transition =
  Platform.OS === 'web' ? ({ transitionDuration: '200ms', transitionProperty: 'all' } as any) : null;

export default function Parcours() {
  const { width } = useWindowDimensions();
  const isMobile = width < layout.mobileBreakpoint;
  const { scrollTo } = useScroll();

  return (
    <View style={styles.section}>
      <Container>
        <SectionTitle
          eyebrow="Choisissez votre parcours"
          title="Deux chemins, un même objectif : réussir"
        />

        <View style={[styles.row, { flexDirection: isMobile ? 'column' : 'row' }]}>
          {CARDS.map((card) => (
            <Pressable
              key={card.title}
              onPress={() => scrollTo(card.target)}
              style={(state: any) => [
                styles.card,
                isMobile && stackItem,
                card.filled ? styles.cardFilled : styles.cardOutline,
                state.hovered && styles.cardHover,
                state.hovered && !card.filled && { borderColor: colors.primary },
                transition,
              ]}
            >
              <View
                style={[
                  styles.icon,
                  { backgroundColor: card.filled ? 'rgba(255,255,255,0.18)' : colors.sky },
                ]}
              >
                <Ionicons
                  name={card.icon}
                  size={26}
                  color={card.filled ? colors.white : colors.primary}
                />
              </View>
              <Text style={[styles.tag, { color: card.filled ? colors.sky : colors.primaryDark }]}>
                {card.tag}
              </Text>
              <Text style={[styles.title, { color: card.filled ? colors.white : colors.ink }]}>
                {card.title}
              </Text>
              <Text style={[styles.text, { color: card.filled ? colors.skyLight : colors.muted }]}>
                {card.text}
              </Text>
              <Text style={[styles.link, { color: card.filled ? colors.white : colors.primary }]}>
                {card.link}
              </Text>
            </Pressable>
          ))}
        </View>
      </Container>
    </View>
  );
}

const styles = StyleSheet.create({
  section: { backgroundColor: colors.white, paddingTop: 80, paddingBottom: 40 },
  row: { gap: 24 },
  card: { flex: 1, padding: 32, borderRadius: 24, gap: 14 },
  cardOutline: { backgroundColor: colors.white, borderWidth: 1.5, borderColor: colors.sky },
  cardFilled: { backgroundColor: colors.primary },
  cardHover: {
    transform: [{ translateY: -4 }],
    shadowColor: colors.ink,
    shadowOpacity: 0.12,
    shadowRadius: 24,
    shadowOffset: { width: 0, height: 12 },
  },
  icon: {
    width: 52,
    height: 52,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tag: { fontSize: 13, fontWeight: '700' },
  title: { fontSize: 26, fontWeight: '800' },
  text: { fontSize: 16, lineHeight: 25 },
  link: { fontWeight: '700', fontSize: 16 },
});
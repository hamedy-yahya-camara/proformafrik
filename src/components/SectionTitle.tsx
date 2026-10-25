import { StyleSheet, Text, View } from 'react-native';
import { colors } from '../constants/theme';

type Props = { eyebrow?: string; title: string; center?: boolean };

export default function SectionTitle({ eyebrow, title, center }: Props) {
  return (
    <View style={[styles.wrap, center && { alignItems: 'center' }]}>
      {eyebrow && <Text style={styles.eyebrow}>{eyebrow}</Text>}
      <Text style={[styles.title, center && { textAlign: 'center' }]}>{title}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { marginBottom: 36, gap: 10 },
  eyebrow: {
    color: colors.primary,
    fontWeight: '700',
    fontSize: 14,
    letterSpacing: 1.5,
    textTransform: 'uppercase',
  },
  title: {
    fontSize: 40,
    lineHeight: 46,
    fontWeight: '800',
    letterSpacing: -1,
    color: colors.ink,
  },
});
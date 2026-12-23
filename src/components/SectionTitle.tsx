import { StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import { colors, layout } from '../constants/theme';

type Props = { eyebrow?: string; title: string; center?: boolean };

export default function SectionTitle({ eyebrow, title, center }: Props) {
  const { width } = useWindowDimensions();
  const isMobile = width < layout.mobileBreakpoint;

  return (
    <View style={[styles.wrap, center && { alignItems: 'center' }]}>
      {eyebrow && <Text style={styles.eyebrow}>{eyebrow}</Text>}
      <Text style={[styles.title, isMobile && styles.titleMobile, center && { textAlign: 'center' }]}>
        {title}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { marginBottom: 36, gap: 10, flexShrink: 1, maxWidth: '100%' },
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
  titleMobile: { fontSize: 30, lineHeight: 36, letterSpacing: -0.5 },
});

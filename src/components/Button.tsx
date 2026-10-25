import { Platform, Pressable, StyleSheet, Text } from 'react-native';
import { colors } from '../constants/theme';

type Props = {
  label: string;
  onPress?: () => void;
  variant?: 'primary' | 'outline';
  size?: 'normal' | 'small';
};

// Animation douce des changements (uniquement sur le web)
const transition =
  Platform.OS === 'web' ? ({ transitionDuration: '150ms', transitionProperty: 'all' } as any) : null;

export default function Button({ label, onPress, variant = 'primary', size = 'normal' }: Props) {
  const isPrimary = variant === 'primary';

  return (
    <Pressable
      onPress={onPress}
      style={(state: any) => [
        styles.base,
        size === 'small' && styles.small,
        isPrimary ? styles.primary : styles.outline,
        state.hovered && (isPrimary ? styles.primaryHover : styles.outlineHover),
        state.hovered && styles.lift,
        state.pressed && styles.pressed,
        transition,
      ]}
    >
      <Text
        style={[
          styles.text,
          size === 'small' && styles.textSmall,
          { color: isPrimary ? colors.white : colors.ink },
        ]}
      >
        {label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    paddingVertical: 16,
    paddingHorizontal: 26,
    borderRadius: 999,
    alignItems: 'center',
  },
  small: { paddingVertical: 12, paddingHorizontal: 22 },
  primary: { backgroundColor: colors.primary },
  primaryHover: { backgroundColor: colors.primaryDark },
  outline: {
    backgroundColor: colors.white,
    borderWidth: 1.5,
    borderColor: colors.skyMid,
  },
  outlineHover: { backgroundColor: colors.skyLight, borderColor: colors.primary },
  lift: { transform: [{ translateY: -2 }] },
  pressed: { opacity: 0.85, transform: [{ translateY: 0 }] },
  text: { fontSize: 16, fontWeight: '700' },
  textSmall: { fontSize: 15 },
});
import { StyleProp, StyleSheet, View, ViewStyle } from 'react-native';
import { layout } from '../constants/theme';

type Props = { children: React.ReactNode; style?: StyleProp<ViewStyle> };

export default function Container({ children, style }: Props) {
  return <View style={[styles.container, style]}>{children}</View>;
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    maxWidth: layout.maxWidth,
    alignSelf: 'center',
    paddingHorizontal: 24,
  },
});
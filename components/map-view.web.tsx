import { Image } from 'expo-image';
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

// react-native-maps is native-only, so on web we show a static map picture.
export const PROVIDER_GOOGLE = 'google';

export default function MapView({ style }: { style?: StyleProp<ViewStyle> } & Record<string, unknown>) {
  return (
    <View style={[styles.frame, style]} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
      <Image source={require('@/assets/images/map.png')} style={StyleSheet.absoluteFill} contentFit="cover" />
    </View>
  );
}

const styles = StyleSheet.create({
  frame: { overflow: 'hidden', backgroundColor: '#fff' },
});

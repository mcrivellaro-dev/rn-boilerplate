import { StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export function HomeCardDetailsScreen() {
  const insets = useSafeAreaInsets();
  return (
    <View
      style={{
        ...styles.container,
        paddingTop: insets.top,
      }}
    >
      <Text>Home card Details Screen</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'green',
  },
});

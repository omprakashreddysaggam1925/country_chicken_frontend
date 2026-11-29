import { Link } from "expo-router";
import { StyleSheet, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function NotFoundScreen() {
  return (
    <SafeAreaView style={styles.page}>
      <Text accessibilityRole="header" style={styles.heading}>Page not found</Text>
      <Link href="/" replace style={styles.link}>Return to Country Chicken</Link>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
    backgroundColor: "#F8F7F3",
  },
  heading: { color: "#17231B", fontSize: 32, fontWeight: "600" },
  link: { color: "#214E34", padding: 16, textDecorationLine: "underline" },
});

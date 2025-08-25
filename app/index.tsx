import { Redirect } from "expo-router";

export default function Index() {
  // Redirect root "/" to your first tab
  return <Redirect href="/(tabs)/Scan" />;
}

import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack>
      {/* Only load the tabs here */}
      <Stack.Screen
        name="(tabs)"
        options={{ headerShown: false }}
      />
    </Stack>
  );
}

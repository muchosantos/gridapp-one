import { Stack } from "expo-router";

export default function MatchStackLayout() {
  return (
    <Stack>
      <Stack.Screen
        name="match"
        options={{
          headerShown: false,
          animation: "slide_from_right",
          presentation: "card",
        }}
      />

      <Stack.Screen
        name="search"
        options={{
          headerShown: false,
          animation: "slide_from_right",
          presentation: "card",
        }}
      />

      <Stack.Screen
        name="enterResult"
        options={{
          headerShown: false,
          animation: "slide_from_right",
          presentation: "card",
        }}
      />
    </Stack>
  );
}

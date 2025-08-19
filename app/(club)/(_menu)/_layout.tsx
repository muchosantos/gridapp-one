import { Stack } from "expo-router";

export default function MenuStackLayout() {
  return (
    <Stack>
      <Stack.Screen
        name="activity"
        options={{
          headerShown: false,
          animation: "slide_from_right",
          presentation: "card",
        }}
      />

      <Stack.Screen
        name="terms"
        options={{
          headerShown: false,
          animation: "slide_from_right",
          presentation: "card",
        }}
      />
      <Stack.Screen
        name="privacy"
        options={{
          headerShown: false,
          animation: "slide_from_right",
          presentation: "card",
        }}
      />

      <Stack.Screen
        name="matchHistory"
        options={{
          headerShown: false,
          animation: "slide_from_right",
          presentation: "card",
        }}
      />
      <Stack.Screen
        name="reservationsHistory"
        options={{
          headerShown: false,
          animation: "slide_from_right",
          presentation: "card",
        }}
      />
    </Stack>
  );
}

import { Stack } from "expo-router";

export default function PlayerStackLayout() {
  return (
    <Stack>
      <Stack.Screen name="tabs" options={{ headerShown: false }} />
      <Stack.Screen name="(_menu)" options={{ headerShown: false }} />
      <Stack.Screen name="(_reservation)" options={{ headerShown: false }} />
      <Stack.Screen name="(_match)" options={{ headerShown: false }} />
      <Stack.Screen name="(_playerProfile)" options={{ headerShown: false }} />
      <Stack.Screen name="(_clubProfile)" options={{ headerShown: false }} />
      <Stack.Screen name="(_tournament)" options={{ headerShown: false }} />

      <Stack.Screen
        name="menu"
        options={{
          headerShown: false,
          animation: "slide_from_right",
          presentation: "card",
        }}
      />

      <Stack.Screen
        name="notifications"
        options={{
          headerShown: false,
          animation: "slide_from_right",
          presentation: "card",
        }}
      />

      <Stack.Screen
        name="clubs"
        options={{
          headerShown: false,
          animation: "slide_from_right",
          presentation: "card",
        }}
      />

      <Stack.Screen
        name="selectTournament"
        options={{
          headerShown: false,
          animation: "slide_from_right",
          presentation: "card",
        }}
      />
    </Stack>
  );
}

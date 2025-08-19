import { Stack } from "expo-router";

export default function ReservationStackLayout() {
  return (
    <Stack>
      <Stack.Screen
        name="reservation"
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

    </Stack>
  );
}

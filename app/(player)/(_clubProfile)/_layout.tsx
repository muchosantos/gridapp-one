import { Stack } from 'expo-router';

export default function AdminProfileLayout() {
  return (
    <Stack>
      <Stack.Screen
        name="[id]"
        options={{
          headerShown: false, // sakriva header
          animation: "slide_from_right",
          presentation: "card",
        }}
      />
    </Stack>
  );
}
import { useUser } from "@clerk/clerk-expo";
import { Redirect, Stack } from "expo-router";

export default function AuthRoutesLayout() {
  const { isSignedIn } = useUser();

  // zapamti da se i odavde vrsi provera ovde
  if (isSignedIn) {
    return <Redirect href="/(index)" />
  }

  return (
    <Stack>
      <Stack.Screen name="index" options={{ headerShown: false }} />
    </Stack>
  );
}

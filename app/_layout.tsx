import { tokenCache } from "@/cache";
import { ClerkLoaded, ClerkProvider } from "@clerk/clerk-expo";
import { useFonts } from "expo-font";
import { Slot } from "expo-router";
import { StatusBar } from "react-native";

import "react-native-reanimated";
import { SafeAreaProvider } from "react-native-safe-area-context";

import { store } from "@/store/store";

import { queryClient } from "@/utils/queryClient";

import { QueryClientProvider } from "@tanstack/react-query";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { Provider } from "react-redux";

const pubilishable_key = process.env.EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY!;

export default function RootLayout() {
  const [loaded] = useFonts({
    NunitoRegular: require("../assets/fonts/Nunito-Regular.ttf"),
    NunitoBold: require("../assets/fonts/Nunito-Bold.ttf"),
    NunitoLight: require("../assets/fonts/Nunito-Light.ttf"),
  });

  if (!loaded) {
    return null;
  }

  if (!pubilishable_key) {
    throw new Error("missing publish key");
  }

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      {/* @ts-ignore */}
      <ClerkProvider publishableKey={pubilishable_key} tokenCache={tokenCache}>
        <ClerkLoaded>
          <QueryClientProvider client={queryClient}>
            <Provider store={store}>
              <SafeAreaProvider>
          
                <Slot />
                <StatusBar backgroundColor="auto" />
              </SafeAreaProvider>
            </Provider>
          </QueryClientProvider>
        </ClerkLoaded>
      </ClerkProvider>
    </GestureHandlerRootView>
  );
}

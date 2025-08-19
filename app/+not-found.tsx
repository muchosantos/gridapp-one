import CustomText from "@/components/shared/CustomText";
import { Stack } from "expo-router";
import React from "react";
import { View } from "react-native";

export default function NotFoundScreen() {
  return (
    <>
      <Stack.Screen options={{ title: "Oops!" }} />
      <View>
        <CustomText>Nije pronadjeno</CustomText>
      </View>
    </>
  );
}

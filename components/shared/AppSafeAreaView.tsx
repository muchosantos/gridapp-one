import React from "react";
import { Platform } from "react-native";
import {
  SafeAreaView,
  useSafeAreaInsets,
} from "react-native-safe-area-context";

interface Props {
  children: React.ReactNode;
  edges?: ("top" | "bottom" | "left" | "right")[];
  bgColor?:string
}

const AppSafeAreaView: React.FC<Props> = ({ children, edges, bgColor }) => {
  const insets = useSafeAreaInsets();

  const resolvedEdges =
    edges ?? (Platform.OS === "android" ? ["top", "bottom"] : ["top"]);

  return (
    <SafeAreaView
      style={{
        flex: 1,
        paddingBottom: Platform.OS === "android" ? insets.bottom : 0,
        backgroundColor:bgColor && bgColor 
      }}
      edges={resolvedEdges}
    >
      {children}
    </SafeAreaView>
  );
};

export default AppSafeAreaView;

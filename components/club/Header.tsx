import { ReactNode } from "react";
import { ImageBackground, StyleSheet, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

interface HeaderProps {
  children: ReactNode;
  cover_image: string;
}

const Header = ({ children, cover_image }: HeaderProps) => {

  const insets = useSafeAreaInsets();
  return (
    <ImageBackground
      source={{ uri: cover_image! }} // ovde stavi svoju sliku
      style={{
        paddingTop: insets.top,
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 10,
        overflow: "hidden",
        paddingHorizontal: 20,
        paddingBottom: 20,
      }}
      resizeMode="cover"
    >
      {/* overlay */}
      <View
        style={{
          ...StyleSheet.absoluteFillObject,
          backgroundColor: "rgba(0,0,0,0.8)",
        }}
      />
      {children}
    </ImageBackground>
  );
};

export default Header;

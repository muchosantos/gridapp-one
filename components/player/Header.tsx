import { ReactNode } from "react";
import { View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

interface HeaderProps {
  children: ReactNode;
}

// ipak player header samo
const Header = ({ children }: HeaderProps) => {
  const insets = useSafeAreaInsets();
  return (
    <View
      style={[
        {
          paddingTop: insets.top,
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          backgroundColor: "#05003F",
          zIndex: 10,
          overflow: "hidden",
          paddingHorizontal: 20,
          height: "auto",
          paddingBottom: 20,
        },
      ]}
    >
      {children}
    </View>
  );
};

export default Header;

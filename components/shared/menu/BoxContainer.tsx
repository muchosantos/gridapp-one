import { ReactNode } from "react";
import { View } from "react-native";

interface BoxContainerProps {
  children: ReactNode;
}

const BoxContainer: React.FC<BoxContainerProps> = ({ children }) => {
  return (
    <View
      style={{
        backgroundColor: "#fff",
        borderRadius: 20,
        padding: 20,
        display: "flex",
        gap: 30,
        marginVertical: 20,
       
      }}
    >
      {children}
    </View>
  );
};

export default BoxContainer;

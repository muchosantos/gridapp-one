import CustomText from "@/components/shared/CustomText";
import { Pressable, View } from "react-native";

type Tab = "klub" | "rezervacije";

interface TabSwitcherProps {
  activeTab: Tab;
  onTabChange: (tab: Tab) => void;
}

const TabSwitcher: React.FC<TabSwitcherProps> = ({
  activeTab,
  onTabChange,
}) => {
  return (
    <View
      style={{
        position: "relative",
        flexDirection: "row",
        borderBottomWidth: 1,
        borderColor: "#ccc",
      }}
    >
      {(["klub", "termini"] as Tab[]).map((tab) => {
        const isActive = activeTab === tab;

        return (
          <Pressable
            key={tab}
            onPress={() => onTabChange(tab)}
            style={{
              flex: 1,
              alignItems: "center",
              paddingVertical: 12,
            }}
          >
            <CustomText
              style={{
                fontSize: 14,
                fontWeight: isActive ? "bold" : "normal",
                color: isActive ? "#000" : "#666",
                textTransform: "capitalize",
              }}
            />
            {isActive && (
              <View
                style={{
                  position: "absolute",
                  bottom: -1,
                  left: 0,
                  right: 0,
                  height: 1,
                  backgroundColor: "black",
                }}
              />
            )}
            <CustomText
              style={{
                fontSize: 20,
                fontWeight: isActive ? 400 : 300,
                color: isActive ? "#000" : "#666",
                textTransform: "capitalize",
              }}
            >
              {tab}
            </CustomText>
          </Pressable>
        );
      })}
    </View>
  );
};

export default TabSwitcher
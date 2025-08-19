import AppSafeAreaView from "@/components/shared/AppSafeAreaView";
import GoBackSecondary from "@/components/shared/GoBackSecondary";
import BoxContainer from "@/components/shared/menu/BoxContainer";
import MainBox, { MainBoxProps } from "@/components/shared/menu/MainBox";
import { MaterialIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { ScrollView } from "react-native";

const Activity = () => {
  const router = useRouter();

  const box1: MainBoxProps[] = [
    {
      IconComponent: <MaterialIcons name="history" size={30} color="black" />,
      title: "Istorija mečeva",
      subtitle: "Pogledajte sve svoje odigrane mečeve.",
      onPress: () => router.push("/(player)/(_menu)/matchHistory"),
    },
    // {
    //   IconComponent: <Ionicons name="bookmarks" size={30} color="black" />,
    //   title: "Istorija rezervacija",
    //   subtitle: "Pogledajte sve svoje rezervisane termine.",
    //   onPress: () => router.push("/(player)/(_menu)/reservationsHistory"),
    // },
    // {
    //   IconComponent: <Ionicons name="trophy-outline" size={30} color="black" />,
    //   title: "Turniri i takmičenja",
    //   subtitle: "Učešća na dogadjajima.",
    //   onPress: () => {
    //     console.log("turniri");
    //   },
    // },
  ];
  return (
    <AppSafeAreaView>
      <GoBackSecondary
        padding={true}
        resetState={false}
        showSave={false}
        title={"Aktivnost"}
      />
      <ScrollView contentContainerStyle={{ paddingHorizontal: 20 }}>
        <BoxContainer>
          {box1.map((item, i) => (
            <MainBox
              key={i}
              IconComponent={item.IconComponent}
              title={item.title}
              subtitle={item.subtitle}
              onPress={item.onPress}
            />
          ))}
        </BoxContainer>
      </ScrollView>
    </AppSafeAreaView>
  );
};

export default Activity;

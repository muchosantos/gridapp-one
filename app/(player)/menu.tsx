import AppSafeAreaView from "@/components/shared/AppSafeAreaView";
import CustomText from "@/components/shared/CustomText";
import GoBackMain from "@/components/shared/GoBackMain";
import AccountMenuHeader from "@/components/shared/menu/AccountMenuHeader";
import BoxContainer from "@/components/shared/menu/BoxContainer";
import BoxHeader from "@/components/shared/menu/BoxHeader";
import MainBox, { MainBoxProps } from "@/components/shared/menu/MainBox";
import SecondaryBox, {
  SecondaryBoxProps,
} from "@/components/shared/menu/SecondaryBox";
import { unsubscribeFromNotifications } from "@/helpers/subscribeToNotifications";
import { useLogout } from "@/hooks/useLogout";
import { RootState } from "@/store/store";
import {
  AntDesign,
  Ionicons,
  SimpleLineIcons
} from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Pressable, ScrollView, View } from "react-native";
import { useSelector } from "react-redux";

const Menu = () => {
  const router = useRouter();
  const player = useSelector((state: RootState) => state.player);

  const box1: MainBoxProps[] = [
    // {
    //   IconComponent: <SimpleLineIcons name="user" size={30} color="black" />,
    //   title: "Uredi profil",
    //   subtitle: "Lični podaci, preference, stil igre ...",
    //   onPress: () => {
    //     router.push("/(player)/(_menu)/editProfile");
    //   },
    // },
    {
      IconComponent: (
        <Ionicons name="tennisball-outline" size={30} color="black" />
      ),
      title: "Vaša aktivnost",
      subtitle: "Rezervacije, prošli mečevi, klubovi, turniri.",
      onPress: () => {
        router.push("/(player)/(_menu)/activity");
      },
    },
    // {
    //   IconComponent: (
    //     <Ionicons name="settings-outline" size={30} color="black" />
    //   ),
    //   title: "Podešavanja",
    //   subtitle: "Privatnost, notifikacije, brisanje naloga.",
    //   onPress: () => {
    //     // router.push("/settings");
    //     console.log("hi");
    //   },
    // },
  ];

  // const box2: MainBoxProps[] = [
  //   {
  //     IconComponent: (
  //       <MaterialCommunityIcons
  //         name="message-processing-outline"
  //         size={30}
  //         color="black"
  //       />
  //     ),
  //     title: "Pomoć",
  //     subtitle: "Komunicirajte sa nasom podrskom.",
  //     onPress: () => {
  //       // router.push("/help");
  //       console.log('hi')
  //     },
  //   },
  //   {
  //     IconComponent: <Octicons name="workflow" size={30} color="black" />,
  //     title: "Kako Grid funkcionise?",
  //     subtitle: "Dokumentacija o nacinu koriscenja aplikacije.",
  //     onPress: () => {
  //       // router.push("/about");
  //       console.log("hi");
  //     },
  //   },
  // ];

  const box3: SecondaryBoxProps[] = [
    {
      IconComponent: (
        <SimpleLineIcons name="book-open" size={30} color="black" />
      ),
      title: "Uslovi korišćenja",
      onPress: () => {
        // router.push("/terms");
        router.push("/(player)/(_menu)/terms");
      },
    },
    {
      IconComponent: <AntDesign name="eyeo" size={30} color="black" />,
      title: "Politika privatnosti",
      onPress: () => {
        router.push("/(player)/(_menu)/privacy");
      },
    },
  ];

  return (
    <AppSafeAreaView>
      <GoBackMain title={""} />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 30 }}
      >
        <AccountMenuHeader name={player.full_name!} />
        <BoxHeader />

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
{/* 
        <BoxContainer>
          {box2.map((item, i) => (
            <MainBox
              key={i}
              IconComponent={item.IconComponent}
              title={item.title}
              subtitle={item.subtitle}
              onPress={item.onPress}
            />
          ))}
        </BoxContainer> */}

        <BoxContainer>
          {box3.map((item, i) => (
            <SecondaryBox
              key={i}
              IconComponent={item.IconComponent}
              title={item.title}
              onPress={item.onPress}
            />
          ))}
        </BoxContainer>

        <BoxContainer>
          <Logout />
        </BoxContainer>
      </ScrollView>
    </AppSafeAreaView>
  );
};

export default Menu;

const Logout = () => {
  const logout = useLogout({ role: "player" });

  const handleLogout = async () => {
    await unsubscribeFromNotifications();
    await logout();
  };

  return (
    <Pressable onPress={handleLogout}>
      <View style={{ flexDirection: "row", alignItems: "center" }}>
        <AntDesign name="poweroff" size={30} color="red" />
        <View style={{ marginLeft: 10 }}>
          <CustomText
            style={{
              fontSize: 14,
              fontWeight: 400,
              color: "red",
            }}
          >
            Logout
          </CustomText>
        </View>
      </View>
    </Pressable>
  );
};

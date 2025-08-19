import { RootState } from "@/store/store";
import { useUser } from "@clerk/clerk-expo";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Pressable, View } from "react-native";
import { useSelector } from "react-redux";
import CustomText from "./CustomText";

interface GoBackSecondaryProps {
  title: string;
  showSave: boolean;
  cancel?: boolean;
  color?: boolean;
  onCancel?: () => void;
  padding?: boolean;
  resetState:boolean;
  resetMatchState?:() => void
}

// prvo ovako, moram da napravim par ui promena bazirano na tome ko gleda ovo.
// iz ovog ugla - konkretno mislim na screen iz player foldera
// 1. mec moze prekinuti onaj koji ga je napravio - samo on.
// 2. rivala moze skloniti user koji je registrovao meč i user koji je rival. Ako screen gleda neki treci user, on nema opcije niti da skloni niti da bilo sta uradi osim da posmatra i udje na profile tih korisnika.

const GoBackSecondary = ({
  title,
  showSave,
  color,
  cancel,
  onCancel,
  padding,
  resetState,
  resetMatchState
}: GoBackSecondaryProps) => {
  const router = useRouter();
  const match = useSelector((state: RootState) => state.match);
  const { user } = useUser();


  return (
    <View
      style={{
        flexDirection: "row",
        alignItems: "center",
        marginBottom: 20,
        justifyContent: "center",
        marginTop: 12,
        paddingHorizontal: padding ? 20 : 0,
      }}
    >
      <Pressable
        onPress={() => {
          router.back()
          if(resetState && resetMatchState) {
            resetMatchState()
          }
        }}
        style={{ position: "absolute", left: padding ? 20 : 0 }}
      >
        <Ionicons
          name="chevron-back"
          size={24}
          color={color ? "#fff" : "#111"}
        />
      </Pressable>
      <CustomText
        style={{
          fontSize: 18,
          color: color ? "#fff" : "#111",
          letterSpacing: -0.5,
        }}
        weight="bold"
      >
        {title}
      </CustomText>
      <Pressable
        style={{ position: "absolute", right: padding ? 20 : 0 }}
        // disabled={!isChanged}
      >
        {/* <Text style={{ color: isChanged ? "#575DFF" : "gray" }}>Sačuvajte</Text> */}
        {showSave && <CustomText>Sačuvajte</CustomText>}
        {cancel && (user?.id === match.player?.id || user?.id === match.clubId) && (
          <Pressable onPress={onCancel}>
            <MaterialCommunityIcons
              name="bookmark-remove"
              size={35}
              color="red"
            />
          </Pressable>
        )}
      </Pressable>
    </View>
  );
};

export default GoBackSecondary;

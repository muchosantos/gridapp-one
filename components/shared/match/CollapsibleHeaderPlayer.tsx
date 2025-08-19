import { shortenName } from "@/helpers/reusable";
import { RootState } from "@/store/store";
import { useUser } from "@clerk/clerk-expo";
import { useRouter } from "expo-router";
import { Image, Pressable, View } from "react-native";
import { useSelector } from "react-redux";
import CustomText from "../CustomText";
import ScoreBox from "../ScoreBox";

interface PlayerState {
  id?: string | null;
  full_name?: string | null;
  image?: string | null;
  score?: number | null;
}

interface PlayerProps {
  player: PlayerState | null;
}

const CollapsibleHeaderPlayer = ({ player }: PlayerProps) => {
  const router = useRouter();
  const { user } = useUser();
  const adminId = useSelector((state: RootState) => state.admin).id;
  const playerId = useSelector((state: RootState) => state.player).id;

  const admin = adminId === user?.id;
  const plyr = playerId === user?.id;

  return (
    <View>
      <Pressable
        onPress={() => {
          // if (!player?.id) return;

          // if (admin) {
          //   router.push({
          //     pathname: "/(club)/(_playerProfile)/[id]",
          //     params: { id: player.id },
          //   });
          // }

          // if (plyr) {
          //   router.push({
          //     pathname: "/(player)/(_playerProfile)/[id]",
          //     params: { id: player.id },
          //   });
          // }
        }}
      >
        <Image
          style={{
            width: 100,
            height: 100,
            borderRadius: 100,
          }}
          source={{ uri: player?.image! }}
        />
      </Pressable>
      <View
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <CustomText
          style={{
            color: "#fff",
            marginTop: 20,
            marginBottom: 10,
            fontSize: 18,
          }}
          weight="bold"
        >
          {shortenName(player?.full_name!)}
        </CustomText>
        <ScoreBox position={true} score={player?.score} />
      </View>
    </View>
  );
};

export default CollapsibleHeaderPlayer;

import { setCreateProfile } from "@/store/createProfilSlice";
import { RootState } from "@/store/store";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useState } from "react";
import { ScrollView, View } from "react-native";
import { useDispatch, useSelector } from "react-redux";
import BasicButton from "../BasicButton";
import PCHeading from "./PCHeading";
import PCSelectInput from "./PCSelectInput";
import PCSubheading from "./PCSubheading";

interface Steps {
  setStep: React.Dispatch<React.SetStateAction<number>>;
}

const TenisCreationStep = ({ setStep }: Steps) => {
  const profile = useSelector((state: RootState) => state.createProfile);
  const dispatch = useDispatch()

  // Postavljamo početne vrednosti iz Redux-a
  const [hand, setHand] = useState(profile.preferred_hand || "");
  const [surface, setSurface] = useState(profile.favorite_surface || "");
  const [playingTime, setPlayingTime] = useState(
    profile.preferred_play_time || ""
  );
  const [matchType, setMatchType] = useState(
    profile.preferred_match_type || ""
  );

  const isAnyFieldEmpty = () => {
    return (
      !hand.trim() ||
      !surface.trim() ||
      !playingTime.trim() ||
      !matchType.trim()
    );
  };

  const addToState = () => {
    const playerProfilePart = {
      preferred_hand: hand,
      favorite_surface: surface,
      preferred_play_time: playingTime,
      preferred_match_type: matchType,
    };

    dispatch(setCreateProfile(playerProfilePart));
    setStep(2);
  };

  return (
    <ScrollView
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{ paddingBottom: 30 }}
      style={{ paddingHorizontal: 20 }}
    >
      <PCHeading title="Teniski profil" />
      <View style={{ marginTop: 20 }}>
        <PCSubheading title="Dominantna ruka" />

        <View style={{ flexDirection: "row", gap: 8 }}>
          <PCSelectInput
            icon={(color) => (
              <MaterialCommunityIcons
                name="hand-back-left"
                size={24}
                color="#05003F"
              />
            )}
            title="Leva"
            isSelected={hand === "Leva"}
            onPress={() => setHand("Leva")}
          />
          <PCSelectInput
            icon={(color) => (
              <MaterialCommunityIcons
                name="hand-back-right"
                size={24}
                color="#05003F"
              />
            )}
            title="Desna"
            isSelected={hand === "Desna"}
            onPress={() => setHand("Desna")}
          />
        </View>
      </View>

      <View style={{ marginTop: 20 }}>
        <PCSubheading title="Preferirana podloga" />

        <View style={{ flexDirection: "row", gap: 8 }}>
          <PCSelectInput
            icon={(color) => (
              <View
                style={{
                  width: 20,
                  height: 20,
                  borderRadius: 100,
                  backgroundColor: "#E48D58",
                }}
              />
            )}
            title="Sljaka"
            isSelected={surface === "Sljaka"}
            onPress={() => setSurface("Sljaka")}
          />
          <PCSelectInput
            icon={(color) => (
              <View
                style={{
                  width: 20,
                  height: 20,
                  borderRadius: 100,
                  backgroundColor: "#588AFF",
                }}
              />
            )}
            title="Beton"
            isSelected={surface === "Beton"}
            onPress={() => setSurface("Beton")}
          />

          <PCSelectInput
            icon={(color) => (
              <View
                style={{
                  width: 20,
                  height: 20,
                  borderRadius: 100,
                  backgroundColor: "#009B03",
                }}
              />
            )}
            title="Trava"
            isSelected={surface === "Trava"}
            onPress={() => setSurface("Trava")}
          />
        </View>
      </View>

      <View style={{ marginTop: 20 }}>
        <PCSubheading title="Preferirano vreme igranja" />

        <View style={{ flexDirection: "row", gap: 8 }}>
          <PCSelectInput
            title="Jutro"
            isSelected={playingTime === "Jutro"}
            onPress={() => setPlayingTime("Jutro")}
          />
          <PCSelectInput
            title="Podne"
            isSelected={playingTime === "Podne"}
            onPress={() => setPlayingTime("Podne")}
          />
          <PCSelectInput
            title="Uveče"
            isSelected={playingTime === "Uveče"}
            onPress={() => setPlayingTime("Uveče")}
          />
        </View>
      </View>

      <View style={{ marginTop: 20, marginBottom: 30 }}>
        <PCSubheading title="Preferirana tip meča" />

        <View style={{ flexDirection: "row", gap: 8 }}>
          <PCSelectInput
            title="Sparing"
            isSelected={matchType === "Sparing"}
            onPress={() => setMatchType("Sparing")}
          />
          <PCSelectInput
            title="Kompetativni"
            isSelected={matchType === "Kompetativni"}
            onPress={() => setMatchType("Kompetativni")}
          />
          <PCSelectInput
            title="Turnirski"
            isSelected={matchType === "Turnirski"}
            onPress={() => setMatchType("Turnirski")}
          />
        </View>
      </View>

      {!isAnyFieldEmpty() && (
        <BasicButton
          title="Dalje"
          color={"#05003F"}
          onPress={() => addToState()}
        />
      )}
    </ScrollView>
  );
};

export default TenisCreationStep;

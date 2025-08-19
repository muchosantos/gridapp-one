import { setCreateProfile } from "@/store/createProfilSlice";
import { RootState } from "@/store/store";
import { supabase } from "@/utils/supabase";
import { useUser } from "@clerk/clerk-expo";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import { ActivityIndicator, Dimensions, ScrollView, View } from "react-native";
import { useDispatch, useSelector } from "react-redux";
import BasicButton from "../BasicButton";
import CustomText from "../CustomText";
import PCHeading from "./PCHeading";
import PCSelectInput from "./PCSelectInput";
import PCSubheading from "./PCSubheading";

interface Steps {
  setStep: React.Dispatch<React.SetStateAction<number>>;
}

const ScoreCreationStep = ({ setStep }: Steps) => {
  const [isAnswered, setIsAnswered] = useState(false);

  const [playingLevel, setPlayingLevel] = useState("");
  const [fitnessLevel, setFitnessLevel] = useState("");
  const [tournamentLevel, setTournamentLevel] = useState("");
  const [playingExperience, setPlayingExperience] = useState("");
  const [otherRacketSports, setOtherRacketSports] = useState("");
  const [hasTrainedTennis, setHasTrainedTennis] = useState("");
  const [age, setAge] = useState("");

  const [score, setScore] = useState<number | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const profile = useSelector((state: RootState) => state.createProfile);
  const dispatch = useDispatch();

  const router = useRouter();

  const { user } = useUser();

  const isAnyFieldEmpty = () => {
    return (
      !playingLevel.trim() ||
      !fitnessLevel.trim() ||
      !tournamentLevel.trim() ||
      !playingExperience.trim() ||
      !otherRacketSports.trim() ||
      !hasTrainedTennis.trim() ||
      !age.trim()
    );
  };

  const calculateScore = () => {
    let score = 0;

    // playingLevel
    switch (playingLevel.trim()) {
      case "Početni":
        score += 0;
        break;
      case "Srednji":
        score += 1;
        break;
      case "Napredni":
        score += 2;
        break;
    }

    // fitnessLevel
    switch (fitnessLevel.trim()) {
      case "Niska":
        score += 0;
        break;
      case "Srednja":
        score += 1;
        break;
      case "Visoka":
        score += 2;
        break;
    }

    // tournamentLevel
    switch (tournamentLevel.trim()) {
      case "Klupski":
        score += 0;
        break;
      case "Regionalni":
        score += 1;
        break;
      case "Nacionalni":
        score += 2;
        break;
    }

    // playingExperience
    switch (playingExperience.trim()) {
      case "- 1 godinu":
        score += 0;
        break;
      case "- 2 godine":
        score += 1;
        break;
      case "+ 2 godine":
        score += 2;
        break;
    }

    // otherRacketSports
    switch (otherRacketSports.trim()) {
      case "Nikada":
        score += 0;
        break;
      case "Da":
        score += 2;
        break;
    }

    // hasTrainedTennis
    switch (hasTrainedTennis.trim()) {
      case "Nikada":
        score += 0;
        break;
      case "Manje od 1 godinu":
        score += 1;
        break;
    }

    // age
    switch (age.trim()) {
      case "18 - 30":
        score += 1;
        break;
      case "31 - 40":
        score += 0.8;
        break;
      case "41 - 50":
        score += 0.5;
        break;
      case "+ 51":
        score += 0.2;
        break;
    }
    // Raw score ide od 0 do 12
    const minRaw = 0;
    const maxRaw = 12;

    // Inicijalni score ide od 3 do 6
    const minTarget = 3;
    const maxTarget = 6;

    const normalizedScore =
      ((score - minRaw) / (maxRaw - minRaw)) * (maxTarget - minTarget) +
      minTarget;

    return normalizedScore;
  };

  const handleNextStep = () => {
    const calculatedScore = calculateScore();
    setScore(calculatedScore);

    dispatch(
      setCreateProfile({
        score: calculatedScore,
        xp: 0,
        fitness_level: fitnessLevel,
        matches_lost:0,
        matches_played:0,
        matches_won:0
      })
    );

    setIsAnswered(true);
  };

  const handleUserProfileToDb = async () => {
    try {      
      const { data, error } = await supabase.from("players").insert([profile]);

      if (error) {
        console.log("Greška pri upisu u players:", error);
        return null;
      } else {
        console.log("Korisnik ubačen:", data);
        router.replace("/(player)/tabs");
      }

      return data;
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <>
      {!isLoading && (
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 30, flexGrow: 1 }}
          style={{ paddingHorizontal: 20 }}
        >
          <PCHeading title="Procenjivanje nivoa igre" />

          {/* pitanja i odgovori */}
          {!isAnswered && (
            <View>
              <View style={{ marginTop: 20 }}>
                <PCSubheading title="Kako procenjujete svoj nivo tenisa?" />

                <View style={{ flexDirection: "row", gap: 8 }}>
                  <PCSelectInput
                    title="Početni"
                    isSelected={playingLevel === "Početni"}
                    onPress={() => setPlayingLevel("Početni")}
                  />
                  <PCSelectInput
                    title="Srednji"
                    isSelected={playingLevel === "Srednji"}
                    onPress={() => setPlayingLevel("Srednji")}
                  />
                  <PCSelectInput
                    title="Napredni"
                    isSelected={playingLevel === "Napredni"}
                    onPress={() => setPlayingLevel("Napredni")}
                  />
                </View>
              </View>

              <View style={{ marginTop: 20 }}>
                <PCSubheading title="Kako procenjujete svoju fizičku spremnost?" />

                <View style={{ flexDirection: "row", gap: 8 }}>
                  <PCSelectInput
                    title="Niska"
                    isSelected={fitnessLevel === "Niska"}
                    onPress={() => setFitnessLevel("Niska")}
                  />
                  <PCSelectInput
                    title="Srednja"
                    isSelected={fitnessLevel === "Srednja"}
                    onPress={() => setFitnessLevel("Srednja")}
                  />
                  <PCSelectInput
                    title="Visoka"
                    isSelected={fitnessLevel === "Visoka"}
                    onPress={() => setFitnessLevel("Visoka")}
                  />
                </View>
              </View>

              <View style={{ marginTop: 20 }}>
                <PCSubheading title="Koji je najviši nivo vašeg takmičarskog tenisa?" />

                <View style={{ flexDirection: "row", gap: 8 }}>
                  <PCSelectInput
                    title="Klupski"
                    isSelected={tournamentLevel === "Klupski"}
                    onPress={() => setTournamentLevel("Klupski")}
                  />
                  <PCSelectInput
                    title="Regionalni"
                    isSelected={tournamentLevel === "Regionalni"}
                    onPress={() => setTournamentLevel("Regionalni")}
                  />
                  <PCSelectInput
                    title="Nacionalni"
                    isSelected={tournamentLevel === "Nacionalni"}
                    onPress={() => setTournamentLevel("Nacionalni")}
                  />
                </View>
              </View>

              <View style={{ marginTop: 20 }}>
                <PCSubheading title="Koliko dugo igrate tenis?" />

                <View style={{ flexDirection: "row", gap: 8 }}>
                  <PCSelectInput
                    title="- 1 godinu"
                    isSelected={playingExperience === "- 1 godinu"}
                    onPress={() => setPlayingExperience("- 1 godinu")}
                  />
                  <PCSelectInput
                    title="- 2 godine"
                    isSelected={playingExperience === "- 2 godine"}
                    onPress={() => setPlayingExperience("- 2 godine")}
                  />
                  <PCSelectInput
                    title="+ 2 godine"
                    isSelected={playingExperience === "+ 2 godine"}
                    onPress={() => setPlayingExperience("+ 2 godine")}
                  />
                </View>
              </View>

              <View style={{ marginTop: 20 }}>
                <PCSubheading title="Da li ste nekada igrali druge reketne sportove?" />

                <View style={{ flexDirection: "row", gap: 8 }}>
                  <PCSelectInput
                    title="Nikada"
                    isSelected={otherRacketSports === "Nikada"}
                    onPress={() => setOtherRacketSports("Nikada")}
                  />
                  <PCSelectInput
                    title="Da"
                    isSelected={otherRacketSports === "Da"}
                    onPress={() => setOtherRacketSports("Da")}
                  />
                </View>
              </View>

              <View style={{ marginTop: 20 }}>
                <PCSubheading title="Da li ste nekada trenirali tenis?" />

                <View style={{ flexDirection: "row", gap: 8 }}>
                  <PCSelectInput
                    title="Ne, nikada"
                    isSelected={hasTrainedTennis === "Nikada"}
                    onPress={() => setHasTrainedTennis("Nikada")}
                  />
                  <PCSelectInput
                    title="Manje od 1 godinu"
                    isSelected={hasTrainedTennis === "Manje od 1 godinu"}
                    onPress={() => setHasTrainedTennis("Manje od 1 godinu")}
                  />
                </View>
              </View>

              <View style={{ marginTop: 20 }}>
                <PCSubheading title="U koju starosnu grupu spadate?" />

                <View style={{ flexDirection: "row", gap: 8 }}>
                  <PCSelectInput
                    title="18 - 30"
                    isSelected={age === "18 - 30"}
                    onPress={() => setAge("18 - 30")}
                  />
                  <PCSelectInput
                    title="31 - 40"
                    isSelected={age === "31 - 40"}
                    onPress={() => setAge("31 - 40")}
                  />
                  <PCSelectInput
                    title="41 - 50"
                    isSelected={age === "41 - 50"}
                    onPress={() => setAge("41 - 50")}
                  />

                  <PCSelectInput
                    title="+ 51"
                    isSelected={age === "+ 51"}
                    onPress={() => setAge("+ 51")}
                  />
                </View>
              </View>

              {!isAnyFieldEmpty() && (
                <BasicButton
                  title="Dalje"
                  color={"#000"}
                  onPress={() => handleNextStep()}
                />
              )}
            </View>
          )}

          {/* Score */}
          {isAnswered && (
            <View
              style={{
                flex: 1,
                justifyContent: "center",
              }}
            >
              <CustomText
                weight="bold"
                style={{ fontSize: 70, textAlign: "center", color: "#05003F" }}
              >
                {score}
              </CustomText>
              <CustomText
                weight="regular"
                style={{
                  fontSize: 16,
                  color: "#05003F",
                  letterSpacing: -0.5,
                  marginBottom: 40,
                }}
              >
                Vaš početni teniski rejting. Ovaj rezultat se bazira na vašim
                odgovorima, a menjaće se kako budete igrali mečeve.
              </CustomText>
              <CustomText
                weight="light"
                style={{
                  fontSize: 12,
                  color: "#05003F",
                  letterSpacing: -0.2,
                  marginBottom: 0,
                }}
              >
                * Za više informacija, pravila o bodovanju možete naći u
                aplikaciji.
              </CustomText>
              <BasicButton
                title="Završite kreiranje profila"
                color={"#05003F"}
                onPress={() => handleUserProfileToDb()}
              />
            </View>
          )}
        </ScrollView>
      )}

      {/* loader */}
      {isLoading && (
        <View
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: Dimensions.get("window").width,
            height: Dimensions.get("window").height,

            justifyContent: "center",
            alignItems: "center",
            zIndex: 9999,
          }}
        >
          <ActivityIndicator size="large" color="#C3D82E" />
        </View>
      )}
    </>
  );
};

export default ScoreCreationStep;

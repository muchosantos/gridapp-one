import {
  calculateMatchXP,
  levelDown,
  levelUp,
  shouldLevelUp,
  xpToLevelUp,
} from "@/helpers/scoreSystem";
import { updatePlayerAfterMatch } from "@/store/playerSlice";
import { RootState } from "@/store/store";
import { supabase } from "@/utils/supabase";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import { useState } from "react";
import { View } from "react-native";
import { useDispatch, useSelector } from "react-redux";
import BasicButton from "../BasicButton";
import CustomText from "../CustomText";
import MatchAddResultSheetInput from "./MatchAddResultSheetInput";
import MatchAddResultSheetPlayer from "./MatchAddResultSheetPlayer";

const MatchAddResultSheet = () => {
  const match = useSelector((state: RootState) => state.match);
  const [playerResult, setPlayerResult] = useState("");
  const [rivalResult, setRivalResult] = useState("");
  const router = useRouter();

  const admin = useSelector((state: RootState) => state.admin);

  const dispatch = useDispatch();

  // poslati notifikaciju ucesnicima da je meč gotov. Isto kao kod cancel sve
  // da updatujes usere i njihov score, win rate, winnings i lost kao i xp

  // sada kada se zavrsi meč prvo idem i updpatujem reservaciju
  // 1. update reservation
  const updateResevationResult = async (reservationId: string) => {
    const playerScore = parseInt(playerResult, 10);
    const rivalScore = parseInt(rivalResult, 10);

    if (isNaN(playerScore) || isNaN(rivalScore)) {
      // console.log("Rezultat nije validan broj.");
      return;
    }

    const resultData = {
      [match.player?.id!]: playerScore,
      [match.rival?.id!]: rivalScore,
    };

    let winnerId = null;
    if (playerScore > rivalScore) {
      winnerId = match.player?.id!;
    } else if (rivalScore > playerScore) {
      winnerId = match.rival?.id!;
    } // ako su isti, ostaje null (nereseno)
    const { error } = await supabase
      .from("reservations")
      .update({
        result: resultData,
        winner: winnerId,
        status: "finished",
      })
      .eq("id", reservationId);

    if (error) {
      // console.log("Greška prilikom upisa rezultata:", error);
    }
  };

  const findReservationSlotsFromId = async (reservationId: string) => {
    const { data, error } = await supabase
      .from("reservation_slots")
      .select("court_slot_id")
      .eq("reservation_id", reservationId);

    if (error) {
      // console.log("Greska prilikom uzimanja slots_ids:", error);
    }

    return data;
  };

  const changeReservedSlots = async (slotIds: string[]) => {
    const { error } = await supabase
      .from("court_slots")
      .update({ is_reserved: false, reserved_by: null })
      .in("id", slotIds);

    if (error) {
      console.error("Greška pri oslobađanju slotova:", error);
    }
  };

  // 2. kada updatujem rezultat, trebam da updatujem profile igraca - kolko pobeda kolko poraza, ako je pobedio pobeda, matches_played i to xp, score i tako dalje.
  const updatePlayersAfterMatch = async (
    playerScore: number,
    rivalScore: number
  ) => {
    const playerId = match.player?.id;
    const rivalId = match.rival?.id;

    const playerWon = playerScore > rivalScore;
    const rivalWon = rivalScore > playerScore;

    // 1. Učitaj trenutne podatke oba igrača
    const { data: playersData, error: playersError } = await supabase
      .from("players")
      .select("*")
      .in("id", [playerId, rivalId]);

    if (playersError) {
      // console.log("Greška pri učitavanju igrača:", playersError);
      return;
    }

    const playerData = playersData.find((p) => p.id === playerId);
    const rivalData = playersData.find((p) => p.id === rivalId);

    // 2. Izračunaj XP promenu za oba
    const playerXPChange = calculateMatchXP(
      playerData.score,
      rivalData.score,
      playerWon
    );
    const rivalXPChange = calculateMatchXP(
      rivalData.score,
      playerData.score,
      rivalWon
    );

    // 3. Izračunaj nove vrednosti za player-a
    let newPlayerXP = playerData.xp + playerXPChange;
    let newPlayerScore = playerData.score;

    if (shouldLevelUp(newPlayerXP, newPlayerScore)) {
      newPlayerXP -= xpToLevelUp(newPlayerScore);
      newPlayerScore = levelUp(newPlayerScore);
    }

    // Ako hoćeš i spuštanje score-a kad XP ode ispod 0:
    if (newPlayerXP < 0) {
      newPlayerScore = levelDown(newPlayerScore);
      newPlayerXP = xpToLevelUp(newPlayerScore) + newPlayerXP; // prenesi negativan XP
    }

    // 4. Izračunaj nove vrednosti za rival-a
    let newRivalXP = rivalData.xp + rivalXPChange;
    let newRivalScore = rivalData.score;

    if (shouldLevelUp(newRivalXP, newRivalScore)) {
      newRivalXP -= xpToLevelUp(newRivalScore);
      newRivalScore = levelUp(newRivalScore);
    }

    if (newRivalXP < 0) {
      newRivalScore = levelDown(newRivalScore);
      newRivalXP = xpToLevelUp(newRivalScore) + newRivalXP;
    }

    // 5. Update oba igrača u bazi
    const { error: updateError } = await supabase.from("players").upsert([
      {
        id: playerId,
        xp: newPlayerXP,
        score: newPlayerScore,
        matches_played: (playerData.matches_played ?? 0) + 1,
        matches_won: (playerData.matches_won ?? 0) + (playerWon ? 1 : 0),
        matches_lost: (playerData.matches_lost ?? 0) + (!playerWon ? 1 : 0),
      },
      {
        id: rivalId,
        xp: newRivalXP,
        score: newRivalScore,
        matches_played: (rivalData.matches_played ?? 0) + 1,
        matches_won: (rivalData.matches_won ?? 0) + (rivalWon ? 1 : 0),
        matches_lost: (rivalData.matches_lost ?? 0) + (!rivalWon ? 1 : 0),
      },
    ]);

    // ovo nece da radi jer istu stvar zovem kada koristim i admina.
    // ali ovde isto mogu uslov

    if (!admin.id) {
      const updatedPlayer = {
        ...playerData, // ili player iz Redux-a ako hoćeš poslednje stanje
        xp: newPlayerXP,
        score: newPlayerScore,
        matches_played: (playerData.matches_played ?? 0) + 1,
        matches_won: (playerData.matches_won ?? 0) + (playerWon ? 1 : 0),
        matches_lost: (playerData.matches_lost ?? 0) + (!playerWon ? 1 : 0),
      };

      // update Redux
      dispatch(updatePlayerAfterMatch(updatedPlayer));

      // update AsyncStorage
      try {
        await AsyncStorage.setItem(
          "player_data",
          JSON.stringify(updatedPlayer)
        );
        // console.log("Player state uspešno updatovan u AsyncStorage");
      } catch (e) {
        // console.log("Greška pri updejtovanju AsyncStorage:", e);
      }
    }

    if (updateError) {
      // console.log("Greška pri updatu igrača:", updateError);
    }
  };

  // 3. treba da se oslobode slotovi. Tu funkiciju istu imas u canceled.

  // 4. poslati notifkacije svim ucesnicima i adminu
  const addReservationReceipt = async (
    reservationId: string,
    userId: string
  ) => {
    const { data, error } = await supabase
      .from("reservation_receipts")
      .insert([
        {
          reservation_id: reservationId,
          user_id: userId,
          read: false,
          type: "finished_reservation",
        },
      ])
      .single();

    if (error) {
      // console.log("Greška prilikom kreiranja notifikacije:", error);
    }

    return data;
  };

  const handleAddResult = async () => {
    const reservationId = match.reservation_id;
    const clubId = match.clubId;
    const rivalId = match.rival?.id;
    const playerId = match.player?.id;

    try {
      await updateResevationResult(reservationId!);
      const slotObjects = await findReservationSlotsFromId(reservationId!);

      if (!slotObjects || slotObjects.length === 0) {
        // console.log("Nema slotova");
        return;
      }

      const slotIds = slotObjects.map((slot) => slot.court_slot_id);

      await changeReservedSlots(slotIds);

      await updatePlayersAfterMatch(
        parseInt(playerResult, 10),
        parseInt(rivalResult, 10)
      );

      await addReservationReceipt(reservationId!, clubId!);
      await addReservationReceipt(reservationId!, rivalId!);
      await addReservationReceipt(reservationId!, playerId!);

      // dodaj notifikacije
      // vrati sve na prvobitno stanje
      // mozda neki laoding state da se to oznaci ali neam veze. Za sada ne
      // posalji ga nazad
      if (!admin.id) {
        router.push("/(player)/tabs");
      } else {
        router.push("/(club)/tabs");
      }
    } catch (error) {
      // console.log(error);
    }
  };

  return (
    <View>
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-around",
          alignItems: "center",
        }}
      >
        <MatchAddResultSheetPlayer
          name={match.player?.full_name!}
          image={match.player?.image!}
        />

        <CustomText style={{ fontSize: 30, color: "#cecece" }}>VS</CustomText>

        <MatchAddResultSheetPlayer
          name={match.rival?.full_name!}
          image={match.rival?.image!}
        />
      </View>

      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-around",
          alignItems: "center",
        }}
      >
        <MatchAddResultSheetInput
          setResult={setPlayerResult}
          result={playerResult}
        />
        <CustomText style={{ fontSize: 30, color: "#cecece" }}>-</CustomText>
        <MatchAddResultSheetInput
          setResult={setRivalResult}
          result={rivalResult}
        />
      </View>

      {playerResult !== "" && rivalResult !== "" && (
        <BasicButton
          onPress={() => handleAddResult()}
          title="Unesite rezultat"
          color="#3053D7"
        />
      )}
    </View>
  );
};

export default MatchAddResultSheet;

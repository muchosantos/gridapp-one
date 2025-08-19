import { setReservation } from "@/store/reservationSlice";
import { RootState } from "@/store/store";
import { Club } from "@/types";
import { format } from "date-fns";
import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import { View } from "react-native";
import { useDispatch, useSelector } from "react-redux";
import BasicButton from "../BasicButton";
import ClubCourts from "./ClubCourts";
import ClubDateSelector from "./ClubDateSelector";
import ClubHeader from "./ClubHeader";
import ClubSlots from "./ClubSlots";

interface ClubInformationProps {
  club: Club;
  showHeaderImage?: boolean;
  dropdown?:boolean
}

const ClubInformation = ({ club, showHeaderImage, dropdown }: ClubInformationProps) => {
  const player = useSelector((state: RootState) => state.player);
  const admin = useSelector((state: RootState) => state.admin);
  const [selectedDate, setSelectedDate] = useState(
    format(new Date(), "yyyy-MM-dd")
  );
  const [toggleClubSlots, setToggleClubSlots] = useState<boolean>(dropdown ? dropdown : false);
  const [selectedCourt, setSelectedCourt] = useState(club.courts[0]?.id || "");
  const [selectedSlotIds, setSelectedSlotIds] = useState<string[]>([]);

  const dispatch = useDispatch();
  const router = useRouter();

  const isAdmin = admin.id !== null;

  // Pronađi selektovani teren
  const court = club.courts.find((c) => c.id === selectedCourt);
  // Uzmi njegove slotove ili prazno ako nema
  const slots = court?.court_slots || [];
  const filteredSlots = slots.filter((slot) => {
    // Izvuci datum iz created_at, bez vremena
    const slotDate = slot.created_at.split("T")[0];
    return slotDate === selectedDate;
  });

  const sortedSlots = [...filteredSlots].sort((a, b) =>
    a.start_time.localeCompare(b.start_time)
  );

  useEffect(() => {
    setSelectedSlotIds([]);
  }, [selectedDate]);

  const handleReservationNextStep = () => {
    // potrebni su podaci

    // 1. ko rezervise id
    const playerId = player.id;
    const playerName = player.full_name;
    const playerImage = player.profile_image;
    const playerScore = player.score;
    // 2. koji klub
    const clubId = club.id;
    const clubName = club.name;
    // 3. koji teren
    const courtId = selectedCourt;
    const courtName =
      club.courts.find((c) => c.id === selectedCourt)?.name || "";
    // 4. koji slot
    const slotIds = selectedSlotIds;
    // 5. datum
    const date = selectedDate;
    // 6. vreme
    const selectedSlots = sortedSlots
      .filter((slot) => selectedSlotIds.includes(slot.id))
      .sort((a, b) => a.start_time.localeCompare(b.start_time));

    const reservationTimeRange =
      selectedSlots.length > 0
        ? `${selectedSlots[0].start_time} - ${
            selectedSlots[selectedSlots.length - 1].end_time
          }`
        : "";

    const reservationObject = {
      player: {
        id: playerId!,
        name: playerName!,
        image: playerImage!,
        score: playerScore!,
      },
      clubId,
      clubName,
      courtId,
      courtName,
      slotIds,
      date,
      reservationTimeRange,
      rival: null,
      reservationType: null,
      matchFormat: null,
    };

    if (!isAdmin) {
      // 5. sve to ubaciti u redux
      dispatch(setReservation(reservationObject));
      // 6. poslati na confirmReservationScreen
      router.push("/(player)/(_reservation)/reservation");
    } else {
      const reservationObjectAdmin = {
        player: null,
        clubId,
        clubName,
        courtId,
        courtName,
        slotIds,
        date,
        reservationTimeRange,
        rival: null,
        reservationType: null,
        matchFormat: null,
      };

      dispatch(setReservation(reservationObjectAdmin));
      router.push("/(club)/(_reservation)/reservation");
    }
  };

  return (
    <View>
      {/* slika */}
      {showHeaderImage && (
        <ClubHeader
          coverImage={club.cover_image}
          title={club.name}
          location={club.location}
        />
      )}
      <ClubDateSelector
        selectedDate={selectedDate}
        onSelect={(date) => setSelectedDate(date)}
        toggle={toggleClubSlots}
        setToggle={setToggleClubSlots}
      />

      {toggleClubSlots && selectedCourt && (
        <>
          <ClubCourts
            courts={club.courts}
            selectedCourt={selectedCourt}
            setSelectedCourt={setSelectedCourt}
          />

          <ClubSlots
            setSelectedSlotIds={setSelectedSlotIds}
            selectedSlotIds={selectedSlotIds}
            slots={filteredSlots}
          />

          {Object.keys(selectedSlotIds).length !== 0 && (
            <View style={{ paddingHorizontal: 20 }}>
              <BasicButton
                title="Rezervišite"
                color="#3053D7"
                onPress={() => handleReservationNextStep()}
              />
            </View>
          )}
        </>
      )}
    </View>
  );
};

export default ClubInformation;

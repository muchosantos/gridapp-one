import { CourtSlot } from "@/types";
import { Pressable, View } from "react-native";
import CustomText from "../CustomText";

type ClubSlotsProps = {
  slots: CourtSlot[]; // prilagodi Tip slotova kako imaš definisano
  selectedSlotIds: string[];
  setSelectedSlotIds: React.Dispatch<React.SetStateAction<string[]>>;
};

const ClubSlots = ({
  slots,
  setSelectedSlotIds,
  selectedSlotIds,
}: ClubSlotsProps) => {
  const sortedSlots = [...slots].sort((a, b) => {
    const toMinutes = (time: string) => {
      const [h, m] = time.split(":").map(Number);
      return h * 60 + m;
    };

    return toMinutes(a.start_time) - toMinutes(b.start_time);
  });

  // Pomoćna funkcija da pretvori "HH:mm" u broj minuta od ponoći (radi poređenja)
  const timeToMinutes = (time: string) => {
    const [h, m] = time.split(":").map(Number);
    return h * 60 + m;
  };

  const handleToggleSlot = (slot: CourtSlot) => {
    const isSelected = selectedSlotIds.includes(slot.id);
    if (isSelected) {
      // Ako je već selektovan, može da se deselectuje (ukloni iz niza)
      setSelectedSlotIds(selectedSlotIds.filter((id) => id !== slot.id));
      return;
    }

    // Ako nije selektovan, proveravamo pravila

    if (selectedSlotIds.length === 0) {
      // Nema još selektovanih, može odmah da se doda
      setSelectedSlotIds([slot.id]);
      return;
    }

    // Uzimamo slot koji je poslednji selektovan (pretpostavljamo da se dodaju hronološki)
    const lastSelectedSlot = slots.find(
      (s) => s.id === selectedSlotIds[selectedSlotIds.length - 1]
    );
    if (!lastSelectedSlot) return; // sigurnosna provera

    // Pretvaramo vreme u minute radi poređenja
    const lastEnd = timeToMinutes(lastSelectedSlot.end_time);
    const currentStart = timeToMinutes(slot.start_time);

    // Pravilo 3 i 4: ne može da se selektuje ako je currentStart < lastEnd (unazad)
    // i ne može ako postoji gap (razlika veća od 0 između lastEnd i currentStart)
    if (currentStart < lastEnd) return; // unazad nije dozvoljeno
    if (currentStart > lastEnd) return; // vremenski gap nije dozvoljen

    // Ako je sve okej, dodajemo slot u selektovane
    setSelectedSlotIds([...selectedSlotIds, slot.id]);
  };

  return (
    <View
      style={{
        paddingHorizontal: 20,
        flexDirection: "row",
        flexWrap: "wrap",
        justifyContent: "flex-start", // promenjeno sa space-between
        marginTop: 5,
      }}
    >
      {sortedSlots.map((slot) => {
        const isSelected = selectedSlotIds.includes(slot.id);
        return (
          <Pressable
          disabled={slot.is_reserved}
            key={slot.id}
            onPress={() => handleToggleSlot(slot)}
            style={{
              backgroundColor: slot.is_reserved
                ? "#05003F"
                : isSelected
                ? "#3053D7"
                : "#fff",
              alignSelf: "flex-start",
              padding: 9,
              borderRadius: 10,
              marginRight: 9, // ako ne koristiš columnGap, ovo je backup za razmak između
              marginBottom: 10, // za vertikalni razmak između redova
            }}
          >
            <CustomText
              style={{
                fontSize: 14,
                color: slot.is_reserved
                  ? "#fff"
                  : isSelected
                  ? "#fff"
                  : "#3053D7",
                textDecorationLine: slot.is_reserved ? "line-through" : "none",
              }}
              weight="bold"
            >
              {slot.start_time} - {slot.end_time}
            </CustomText>
          </Pressable>
        );
      })}
    </View>
  );
};

export default ClubSlots;

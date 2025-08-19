import { formatSimpleDate } from "@/helpers/reusable";
import { FontAwesome6 } from "@expo/vector-icons";
import { Pressable, View } from "react-native";
import CustomText from "../CustomText";

interface SelectTournamentBoxProps {
  title: string;
  type: string;
  icon: React.ReactNode;
  count: number;
  start_date: number;
  end_date: number;
  onNext:() => void
}

const SelectTournamentBox: React.FC<SelectTournamentBoxProps> = ({
  title,
  type,
  icon,
  count,
  start_date,
  end_date,
  onNext
}) => {
  const getProgress = () => {
    const startDate = new Date(start_date);
    const endDate = new Date(end_date);
    const now = new Date();

    if (now <= startDate) return 0;
    if (now >= endDate) return 100;

    const totalDuration = endDate.getTime() - startDate.getTime();
    const elapsed = now.getTime() - startDate.getTime();

    return (elapsed / totalDuration) * 100;
  };

  const progress = getProgress();

  const start = formatSimpleDate(start_date.toString())
  const end = formatSimpleDate(end_date.toString())
  return (
    <Pressable
      onPress={onNext}
      style={{
        padding: 20,
        borderRadius: 10,
        backgroundColor: "#fff",
        marginBottom: 10,
      }}
    >
      <View style={{ marginBottom: 20 }}>{icon}</View>
      <View>
        <CustomText
          weight="bold"
          style={{ fontSize: 20, letterSpacing: -1, marginBottom: 10 }}
        >
          {title}
        </CustomText>
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 10,
            marginBottom: 10,
          }}
        >
          <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
            <CustomText style={{ letterSpacing: -0.5, color: "#7a7a7a" }}>
              Grupna faza
            </CustomText>
            <FontAwesome6 name="users-viewfinder" size={18} color="#7a7a7a" />
            <CustomText style={{ color: "#7a7a7a" }}>{count}</CustomText>
          </View>
          <View>
            <CustomText
              weight="light"
              style={{ color: "#7a7a7a", fontSize: 12 }}
            >
              {start} - {end}
            </CustomText>
            {/* Progress Bar Wrapper */}
            <View
              style={{
                height: 4,
                width: "100%",
                backgroundColor: "#e0e0e0",
                borderRadius: 3,
                overflow: "hidden",
                marginTop: 5,
              }}
            >
              <View
                style={{
                  width: `${progress}%`,
                  height: "100%",
                  backgroundColor: "#007bff",
                }}
              />
            </View>
          </View>
        </View>
      </View>
    </Pressable>
  );
};

export default SelectTournamentBox;

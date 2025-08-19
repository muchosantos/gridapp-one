import { formatSimpleDate, formatUTCDateTime } from "@/helpers/reusable";
import { Image, View } from "react-native";
import CustomText from "../CustomText";

interface NotificationRivalBoxProps {
  isRead: boolean;
  playerImage: string;
  playerName: string;
  date: string;
  timeRange: string;
  clubName: string;
  courtName: string;
  createdAt: string;
}
const NotificationRivalBox = ({
  isRead,
  playerImage,
  playerName,
  date,
  clubName,
  courtName,
  createdAt,
  timeRange,
}: NotificationRivalBoxProps) => {
  return (
    <View
      style={{
        padding: 10,
        paddingHorizontal: 20,
        flexDirection: "row",
        gap: 10,
        marginBottom: 5,
        backgroundColor: isRead ? "#fff" : "#E0DEFF",
      }}
    >
      <View>
        <Image
          source={{ uri: playerImage }}
          style={{
            width: 40,
            height: 40,
            borderRadius: 1000,
            backgroundColor: "#cecece",
          }}
        />
      </View>

      <View style={{ flex: 1 }}>
        <CustomText
          style={{
            flexWrap: "wrap",
            fontSize: 14,
            letterSpacing: -0.2,
            marginBottom: 10,
          }}
        >
          {playerName} vas je pozvao na meč zakazan za{" "}
          <CustomText weight="bold">
            {formatSimpleDate(date)} od {timeRange}. {clubName} - {courtName}
          </CustomText>
        </CustomText>
        <CustomText weight="regular" style={{ fontSize: 10, color: "#7a7a7a" }}>
          {formatUTCDateTime(createdAt)}
        </CustomText>
      </View>
    </View>
  );
};

export default NotificationRivalBox;

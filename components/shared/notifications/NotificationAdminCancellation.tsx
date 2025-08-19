import { formatSimpleDate, formatUTCDateTime } from "@/helpers/reusable";
import { Image, View } from "react-native";
import CustomText from "../CustomText";

interface NotificationCanceledBoxProps {
  isRead: boolean;
  playerImage: string;
  timeRange: string;
  playerName: string;
  courtName: string;
  date: string;
  createdAt: string;
}
const NotificationAdminCancellation = ({
  isRead,
  playerImage,
  playerName,
  courtName,
  createdAt,
  date,
  timeRange,
}: NotificationCanceledBoxProps) => {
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
          <CustomText weight="bold">{playerName}</CustomText> je{" "}
          <CustomText style={{ color: "red" }}>otkazao</CustomText> rezervaciju
          i termin od {""}
          <CustomText weight="bold">
            {timeRange} - {courtName}
          </CustomText>{" "}
          za {formatSimpleDate(date)}
        </CustomText>
        <CustomText weight="regular" style={{ fontSize: 10, color: "#7a7a7a" }}>
          {formatUTCDateTime(createdAt)}
        </CustomText>
      </View>
    </View>
  );
};

export default NotificationAdminCancellation;

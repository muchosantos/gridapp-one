import { formatSimpleDate, formatUTCDateTime } from "@/helpers/reusable";
import { Image, View } from "react-native";
import CustomText from "../CustomText";

interface NotificationCanceledBoxProps {
  isRead: boolean;
  clubImage: string;
  timeRange: string;
  clubName: string;
  courtName: string;
  date: string;
  createdAt: string;
}
const NotificationCanceledBox = ({
  isRead,
  clubImage,
  clubName,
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
          source={{ uri: clubImage }}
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
          Rezervacija od{" "}
          <CustomText weight="bold">
            {timeRange} {clubName} - {courtName}
          </CustomText>{" "}
          za {formatSimpleDate(date)} je{" "}
          <CustomText weight="bold" style={{ color: "red" }}>
            otkazana
          </CustomText>
          .
        </CustomText>
        <CustomText weight="regular" style={{ fontSize: 10, color: "#7a7a7a" }}>
          {formatUTCDateTime(createdAt)}
        </CustomText>
      </View>
    </View>
  );
};

export default NotificationCanceledBox;

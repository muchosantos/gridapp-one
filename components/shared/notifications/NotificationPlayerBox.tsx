import { formatSimpleDate, formatUTCDateTime } from "@/helpers/reusable";
import { Image, View } from "react-native";
import CustomText from "../CustomText";

interface NotificationPlayerBoxProps {
  isRead: boolean;
  clubImage: string;
  timeRange: string;
  clubName: string;
  courtName: string;
  date: string;
  createdAt: string;
}
const NotificationPlayerBox = ({
  isRead,
  clubImage,
  clubName,
  courtName,
  createdAt,
  date,
  timeRange,
}: NotificationPlayerBoxProps) => {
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
          Rezervisali ste novi termin od{" "}
          <CustomText weight="bold">
            {timeRange} {clubName} - {courtName}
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

export default NotificationPlayerBox;

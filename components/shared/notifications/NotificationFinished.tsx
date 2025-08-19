import { formatSimpleDate, formatUTCDateTime } from "@/helpers/reusable";
import { Image, View } from "react-native";
import CustomText from "../CustomText";

interface NotificationFinishedBoxProps {
  isRead: boolean;
  clubImage: string;
  playerImage: string;
  rivalImage: string | null;
  timeRange: string;
  clubName: string;
  courtName: string;
  date: string;
  createdAt: string;
  isAdmin?:boolean
}
const NotificationFinishedBox = ({
  isRead,
  clubImage,
  playerImage,
  rivalImage,
  clubName,
  courtName,
  createdAt,
  date,
  isAdmin,
  timeRange,
}: NotificationFinishedBoxProps) => {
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
      <View style={{ width: 40, height: 40 }}>
        <Image
          source={{ uri: playerImage }}
          style={{
            width: 30,
            height: 30,
            borderRadius: 2000,
            backgroundColor: "#cecece",
            position: "absolute",
            left: 0,
            top: 10,
            zIndex: 2,
          }}
        />
        <Image
          source={{ uri: rivalImage! }}
          style={{
            width: 30,
            height: 30,
            borderRadius: 2000,
            backgroundColor: "#cecece",
            position: "absolute",
            left: 5,
            top: 0,
            zIndex: 1,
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
            {timeRange} {!isAdmin && clubName} - {courtName}
          </CustomText>{" "}
          za {formatSimpleDate(date)} je{" "}
          <CustomText weight="bold" style={{ color: "green" }}>
            završena.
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

export default NotificationFinishedBox;

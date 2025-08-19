import { View } from "react-native";
import MapView, { Marker } from "react-native-maps";

interface ClubMapLocationProps {
  latitude: number;
  longitude: number;
  name: string;
}
const ClubMapLocation = ({
  latitude,
  longitude,
  name,
}: ClubMapLocationProps) => {

  return (
    <View style={{ height: 200, width: "100%", marginVertical: 50 }}>
      <MapView
        style={{ flex: 1, width: "100%", height: "100%" }}
        initialRegion={{
          latitude: latitude,
          longitude: longitude,
          latitudeDelta: 0.01,
          longitudeDelta: 0.01,
        }}
      >
        <Marker
          coordinate={{
            latitude: latitude,
            longitude: longitude,
          }}
          title={name}
        />
      </MapView>
    </View>
  );
};

export default ClubMapLocation;

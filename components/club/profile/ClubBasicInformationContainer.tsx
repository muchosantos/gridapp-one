import { View } from "react-native";
import LastTenMatchesForClub from "../boxes/LastTenMatchesForClub";
import ClubFacilites from "./ClubFacilities";
import ClubInfoOne from "./ClubInfoOne";
import ClubMapLocation from "./ClubMapLocation";
import ClubPersonalInfo from "./ClubPersonalinfo";

interface ClubBasicInformationContainerProps {
  admin: any;
}
const ClubBasicInformationContainer: React.FC<
  ClubBasicInformationContainerProps
> = ({ admin }) => {
  const sport = admin.sport;
  const courtsNum = admin.courts ? admin.courts : '2';
  const price = admin.price_per_hour;
  const facilities = admin.facilities;
  const phone_number = admin.phone_number;
  const email = admin.email;
  const location = admin.location;
  const working_hours = admin.working_hours;
  const google_location = admin.google_location;
  const longitude = admin.longitude;
  const latitude = admin.latitude;
  const name = admin.name;
  const adminId = admin.id;

  return (
    <View>
      <ClubInfoOne
        sport={sport}
        courts={courtsNum}
        location={location}
        price={price}
      />
      <ClubFacilites facilities={facilities} />
      <ClubPersonalInfo
        phone_number={phone_number}
        email={email}
        working_hours={working_hours}
        location={google_location}
      />
      <ClubMapLocation longitude={longitude} latitude={latitude} name={name} />

      {/* turniri koje ima on*/}
      {/* za sad napravi samo placeholder za to, pa ga skloni, a onda posle samo da se ubaci. */}
      {/* komponentu imas, imas sve, samo prekopiraj */}

      {/* sada ovde trebam da povucem uz ovo sve i njegove gotove rezervacije, tj gotove mečeve */}
      <LastTenMatchesForClub adminId={adminId} />
    </View>
  );
};

export default ClubBasicInformationContainer;

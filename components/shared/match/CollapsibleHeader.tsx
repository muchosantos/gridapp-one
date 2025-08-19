import { clearMatch } from "@/store/matchSlice";
import { RootState } from "@/store/store";
import React from "react";
import { ImageBackground, StyleSheet, View } from "react-native";
import Animated, {
  Extrapolation,
  interpolate,
  SharedValue,
  useAnimatedStyle,
} from "react-native-reanimated";
import { useDispatch, useSelector } from "react-redux";

import CustomText from "../CustomText";
import GoBackSecondary from "../GoBackSecondary";
import CollapsibleHeaderPlayer from "./CollapsibleHeaderPlayer";
import MatchAddPlayer from "./MatchAddPlayer";

export const MAX_HEIGHT = 470;
export const MIN_HEIGHT = 200;

interface CollapsibleHeaderProps {
  scrollY: SharedValue<number>;
  onCancel: () => void;
  onAddRival: () => void;
}

const CollapsibleHeader: React.FC<CollapsibleHeaderProps> = ({
  scrollY,
  onCancel,
  onAddRival,
}) => {
  const dispatch = useDispatch();
  const match = useSelector((state: RootState) => state.match);
  const animatedStyle = useAnimatedStyle(() => {
    const height = interpolate(
      scrollY.value,
      [0, MAX_HEIGHT - MIN_HEIGHT],
      [MAX_HEIGHT, MIN_HEIGHT],
      Extrapolation.CLAMP
    );

    return {
      height,
    };
  });

  const playerOpacityStyle = useAnimatedStyle(() => {
    const opacity = interpolate(
      scrollY.value,
      [0, MAX_HEIGHT - MIN_HEIGHT], // od skroz raširenog do kolapsiranog
      [1, 0], // postepeni fade out
      Extrapolation.CLAMP
    );
    return { opacity };
  });

  // znaci ovde sad moram da stavim da rezervacija moze da se prekine je l tako.
  // pored toga moram da stavim da se unesu rezultati kada se meč zavrsi.
  // na bazi u reservations tabeli stoji status row. Tu ce se primati vrednosti canceled | finished | inProgress
  // prvo oznacava se rezervacija ponistila, drugi da se zavrsila i da se rezultat uneo i trece da jos nije ni jedno ni drugo
  // sto me dovodi do toga da u reservations moram da stavim rezultat. E sad taj rezultat za pocetak moze da bude samo do 9 gemova
  // za pocetak mislim da je to dovoljno i to je pro set. Ovde stoji na reservations type - gde za sad moze da bude Turnir Svilajnac ili trening. Od tog type-a zavisi koje ce on moci polja da unese. Ako je bio trening, onda nikakva polja nece ni da mu izlaze. Ako je bio mec unosi se rezultat. Znaci to ce da bude hardcoded sada, ali u buduce ne.
  // znaci prvo ovako type = 'Turnir liga Svilajnac' | "Sparing" | "Trening"
  // ako je type turnig liga svilajnac | sparing - onda se stavlja pro set i rezultat moze da bude do 9. Ako je trening onda se ne stavlja rezultat.

  const resetMatchState = () => {
    dispatch(clearMatch());
  };

  const isMatchNotCanceled =
    match.reservationStatus === "canceled" ? false : true;

  const canCancel = !(
    match.reservationStatus === "finished" ||
    match.reservationStatus === "canceled"
  );

  return (
    <Animated.View
      style={[
        {
          paddingHorizontal: 20,
          paddingTop: 55,
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 10,
          borderBottomLeftRadius: 20,
          borderBottomRightRadius: 20,
          overflow: "hidden",
        },
        animatedStyle,
      ]}
    >
      <ImageBackground
        source={require("../../../assets/images/clay-court.jpeg")}
        style={StyleSheet.absoluteFill}
        resizeMode="cover"
      >
        <Animated.View
          style={{
            ...StyleSheet.absoluteFillObject,
            backgroundColor: "rgba(0,0,0,0.6)", // overlay crni sa 0.5 opacity
            borderBottomLeftRadius: 20,
            borderBottomRightRadius: 20,
          }}
        />
      </ImageBackground>

      <GoBackSecondary
        showSave={false}
        title={match.matchType!}
        color={true}
        cancel={canCancel}
        onCancel={() => onCancel()}
        resetState={true}
        resetMatchState={resetMatchState}
      />
      <View style={{ justifyContent: "center", alignItems: "center" }}>
        <CustomText
          weight="bold"
          style={{
            color: "#fff",
            fontSize: 18,
            letterSpacing: -0.5,
            marginBottom: 10,
            textAlign: "center",
          }}
        >
          {match.clubName} - {match.courtName}
        </CustomText>
        {isMatchNotCanceled ? (
          <CustomText style={{ color: "#fff" }}>
            {match.surface} | {match.indoor ? "Indoor" : "Outdoor"}
          </CustomText>
        ) : (
          <CustomText style={{ color: "red", fontSize: 18 }}>
            Rezervacija je otkazana.
          </CustomText>
        )}
      </View>

      <Animated.View
        style={[
          {
            marginTop: 40,
          },
          playerOpacityStyle,
        ]}
      >
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
          }}
        >
          <CollapsibleHeaderPlayer player={match?.player} />
          {match.result !== null && (
            <View style={{ flexDirection: "row", gap: 10, marginTop: 20 }}>
              <CustomText
                weight={
                  (match.result[match.player!.id!] ?? 0) >
                  (match.result[match.rival!.id!] ?? 0)
                    ? "bold"
                    : "light"
                }
                style={{ color: "#fff", fontSize: 50 }}
              >
                {match.result[match.player!.id!] ?? 0}
              </CustomText>

              <CustomText style={{ color: "#fff", fontSize: 50 }}>:</CustomText>

              <CustomText
                weight={
                  (match.result[match.rival!.id!] ?? 0) >
                  (match.result[match.player!.id!] ?? 0)
                    ? "bold"
                    : "light"
                }
                style={{ color: "#fff", fontSize: 50 }}
              >
                {match.result[match.rival!.id!] ?? 0}
              </CustomText>
            </View>
          )}

          {isMatchNotCanceled && (
            <>
              {match.rival?.id !== undefined && (
                <CollapsibleHeaderPlayer player={match?.rival} />
              )}
              {match.rival?.id === undefined &&
                match.reservationStatus !== "finished" && (
                  <MatchAddPlayer onPress={onAddRival} />
                )}
            </>
          )}
        </View>

        <View
          style={{
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            marginTop: 20,
          }}
        >
          <CustomText style={{ color: "#fff", fontSize: 12 }}>
            {match.date}
          </CustomText>
          <CustomText weight="bold" style={{ color: "#fff", fontSize: 12 }}>
            {match.time}
          </CustomText>
        </View>
      </Animated.View>
    </Animated.View>
  );
};

export default CollapsibleHeader;

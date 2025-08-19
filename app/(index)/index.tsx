import AppSafeAreaView from "@/components/shared/AppSafeAreaView";
import { subscribeToNotifications } from "@/helpers/subscribeToNotifications";
import { useAppDispatch } from "@/store/store";
import { supabase } from "@/utils/supabase";
import { useUser } from "@clerk/clerk-expo";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { ActivityIndicator, Dimensions, View } from "react-native";

export default function HomeScreen() {
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const router = useRouter();

  // ako je ulogovan, ali ovde je pitanje. moram da izvlacim iz njega neke
  // dodatne informacije - role.
  // ali ako je logika ovde za preuzimanje podataka, nek ostane taj route

  // 1. Ovde registrujem usera na users u supabase, dodam mu role, email.. sve informacije sem pass

  // 2. Udradim jedan loader dok sve to u pozadini ne zavrsim.
  // 3. Logika kako podeliti admina i user-a.. S obzirom da je sad put kraci, dolazi se sa login-a u svakom slucaju, ovde je potrebno da se razmisli sada. Postoje sledeci slucajevi

  // a) User je nov i user je igrac.
  // b) User nije nov i user je igrac
  // c) User je admin

  // u svakom slucaju ovde se vrsi logika provere svega toga. Sta ja imam ovde u ovom trenutku - id, email. Nista vise ne mogu da dodam na clerk. Ne mogu ni da registrujem na bazi iz autentikacije zato sto

  // Jedan dobar korak u svemu tome jeste sto ovde kada se neko registruje on je mahinalno igrac
  // ali kada neko udje od ranije, moze se desiti i da je admin. Zato je
  // 0. Proveriti da li slucajno user ne postoji u redux ili negde jer moze se desiti da dodje slucajno odnekud ovde ( iz logina )
  // 1. Proveriti da li na bazi postoji user sa tim id-em
  // 2. Ako ne postoji napraviti novog usera sa role = player
  // 3. Ako postoji -> kao admin -> salji na admin route ili ako postoji -> postoji kao player -> salji na player route.
  // 4. Dodatne stvar. Ako se user kojim slucajevm registrovao u bazu, i nov je, ali nije uneo svoje podatke za kreiranje profila, mozda bih mogao da promenim logiku i preusmerim to kreiranje profila uvek tamo kod njega u player-u.Zato sto moze da se desi da njega preusmeri u player, a on nije upotpunio profil nakon registracije, i onda mi to napravi problem. Pa je potrebno da imam jos jednu vrstu provere na onom tamo screen-u i route-u.

  // prvo ovako - loading state je na true. Dok se drugacije ne odradi

  // idemo, loading state radi svoj posao. Ja koristim useEffect da radim provere
  const { isSignedIn, user } = useUser();
  const dispatch = useAppDispatch();

  useEffect(() => {
    if (!isSignedIn || !user) return;

    // druga provera jeste da li user postoji na bazi
    const checkUserExists = async () => {
      const { data, error } = await supabase
        .from("users")
        .select("id")
        .eq("id", user.id)
        .single();

      if (error && error.code !== "PGRST116") {
        // console.log("Supabase error:", error);
        return;
      }

      if (data) {
        // ako user postoji u bazi ... resi to posle jer sad ne postoji
        // console.log("User postoji u bazi");
        dispatch(subscribeToNotifications(user.id));
        // ako user postoji u bazi, uzimam njegov role i preusmeravam ga gde treba.
        const { data, error } = await supabase
          .from("users")
          .select("*") // možeš ovde specificirati kolone ako želiš, npr. .select("id, role, email")
          .eq("id", user.id)
          .single();

        if (error) {
          // console.log("Greška pri dohvatanju usera:", error);
        } else {
          // console.log("User podaci:", data);
          // ako postoji, proveravam mu role i preusmeravam ga, a tamo fetchujem podatke dalje o njemu
          if (data.role === "player") {
            router.replace("/(player)/tabs");
          } else if (data.role === "admin") {
            router.replace("/(club)/tabs");
            // tu treba da se subscribe na slots
          }
        }
      } else {
        // ako user ne postoji u bazi kreiraj ga kao igrača.
        // console.log("User ne postoji u bazi, ubacujem ga");
        const createUser = {
          id: user.id,
          role: "player",
          email: user?.emailAddresses[0]?.emailAddress,
        };

        const { data, error } = await supabase
          .from("users")
          .insert([createUser]);

        if (error) {
          // console.log("Greška pri ubacivanju usera:", error);
        } else {
          // console.log("User uspešno dodat:", data);
          dispatch(subscribeToNotifications(user.id));
          router.replace("/(profileCreation)");
          // ako je user uspesno ubačen u bazu, ubacujem ga u redux i saljem direktno na createProfile gde ce on moci da popunjava sve sto je potrebno i odgovara na pitanja
        }
      }
    };

    checkUserExists();
  }, [isSignedIn, user, router, dispatch]);

  return (
    <AppSafeAreaView bgColor="#05003F">
      {isLoading && (
        <View
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: Dimensions.get("window").width,
            height: Dimensions.get("window").height,

            justifyContent: "center",
            alignItems: "center",
            zIndex: 9999,
          }}
        >
          <ActivityIndicator size="large" color="#C3D82E" />
        </View>
      )}
    </AppSafeAreaView>
  );
}

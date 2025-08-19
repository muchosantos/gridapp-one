import AppSafeAreaView from "@/components/shared/AppSafeAreaView";
import CustomText from "@/components/shared/CustomText";
import GoBackSecondary from "@/components/shared/GoBackSecondary";
import TermBox from "@/components/shared/TermBox";

import { ScrollView, View } from "react-native";

const Privacy = () => {
  const policy = [
    {
      title: "1. Vrste podataka koje prikupljamo",
      text: "Aplikacija ne prikuplja lične podatke bez vaše izričite saglasnosti. Podaci koji se mogu prikupljati uključuju ime, e-mail adresu, tehničke informacije o uređaju, kao i informacije vezane za korišćenje aplikacije (npr. zakazani termini, rezultati, statistike).",
    },
    {
      title: "2. Način korišćenja podataka",
      text: "Prikupljeni podaci koriste se isključivo radi omogućavanja funkcionalnosti Aplikacije, poboljšanja korisničkog iskustva, tehničke podrške i slanja važnih obaveštenja korisnicima.",
    },
    {
      title: "3. Deljenje podataka",
      text: "Vaši podaci se ne dele sa trećim licima osim ako to nije zakonski obavezno, ako date izričitu saglasnost, ili ako je to neophodno za funkcionisanje Aplikacije (npr. hosting provajderi koji poštuju standarde zaštite podataka).",
    },
    {
      title: "4. Bezbednost podataka",
      text: "Preduzimamo odgovarajuće tehničke i organizacione mere kako bismo zaštitili vaše podatke od neovlašćenog pristupa, gubitka ili zloupotrebe.",
    },
    {
      title: "5. Prava korisnika",
      text: "Imate pravo da zatražite pristup, izmenu ili brisanje svojih podataka, kao i da povučete saglasnost za njihovu obradu u bilo kom trenutku.",
    },
    {
      title: "6. Korišćenje lokalne memorije",
      text: "Aplikacija može koristiti lokalnu memoriju uređaja za čuvanje podešavanja i korisničkih podataka neophodnih za funkcionisanje aplikacije.",
    },
    {
      title: "7. Promene politike",
      text: "Zadržavamo pravo izmene ove Politike privatnosti u bilo kom trenutku. O eventualnim izmenama korisnici će biti blagovremeno obavešteni unutar aplikacije.",
    },
    {
      title: "8. Kontakt",
      text: "Za sva pitanja ili zahteve u vezi sa privatnošću, možete nas kontaktirati putem e-mail adrese: scopesolutions@gmail.com",
    },
  ];

  return (
    <AppSafeAreaView>
      <GoBackSecondary
        resetState={false}
        showSave={false}
        title={"Uslovi korišćenja"}
        padding={true}
      />
      <ScrollView
        style={{ marginTop: 20, paddingHorizontal: 20 }}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 30 }}
      >
        <CustomText style={{ fontSize: 22, marginBottom: 20 }} weight="bold">
          Politika privatnosti
        </CustomText>
        <CustomText style={{ marginBottom: 10 }}>
          Dobrodošli u Politiku privatnosti aplikacije Grid koju pruža Scope
          Solutions. Ova politika objašnjava koje podatke prikupljamo, kako ih
          koristimo, kako ih štitimo i koja su vaša prava kao korisnika.
        </CustomText>
        <CustomText style={{}}>
          Korišćenjem aplikacije, saglasni ste sa ovom Politikom privatnosti.
          Ako se ne slažete sa bilo kojim delom politike, molimo vas da ne
          koristite aplikaciju.
        </CustomText>

        <View style={{ marginVertical: 20 }}>
          {policy.map((item, i) => (
            <TermBox key={i} title={item.title} text={item.text} />
          ))}
        </View>
      </ScrollView>
    </AppSafeAreaView>
  );
};

export default Privacy;

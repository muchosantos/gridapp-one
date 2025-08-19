import AppSafeAreaView from "@/components/shared/AppSafeAreaView";
import CustomText from "@/components/shared/CustomText";
import GoBackSecondary from "@/components/shared/GoBackSecondary";
import TermBox from "@/components/shared/TermBox";
import { ScrollView, View } from "react-native";

const Terms = () => {
  const terms = [
    {
      title: "1. Prihvatanje uslova",
      text: "Korišćenjem aplikacije, potvrđujete da ste pročitali, razumeli i prihvatili ove uslove korišćenja.",
    },
    {
      title: "2. Dozvoljena upotreba",
      text: "Aplikacija je namenjena ličnoj i nekomercijalnoj upotrebi. Zabranjeno je zloupotrebljavati Aplikaciju na bilo koji način koji bi mogao štetiti drugim korisnicima, aplikaciji, njenom razvoju ili funkcionisanju. Nije dozvoljeno koristiti Aplikaciju za bilo kakve nezakonite ili neovlašćene svrhe.",
    },
    {
      title: "3. Intelektualna svojina",
      text: "Sva prava intelektualne svojine na Aplikaciji, uključujući softver, dizajn, tekst, grafiku i ostale sadržaje, pripadaju [Tvoje ime] ili trećim licima koja su dodelila prava. Nije dozvoljeno kopiranje, distribucija, modifikacija ili reprodukcija bilo kog dela Aplikacije bez prethodnog pismenog odobrenja.",
    },
    {
      title: "4. Privatnost",
      text: "Ne prikupljamo lične podatke bez vaše saglasnosti. Sve informacije koje korisnik unese koriste se isključivo za funkcionisanje Aplikacije i poboljšanje korisničkog iskustva. Više informacija o načinu obrade i zaštite podataka pronađite u [Politici privatnosti].",
    },
    {
      title: "5. Odgovornost",
      text: 'Aplikacija se pruža "kakva jeste" bez ikakvih garancija, izričitih ili podrazumevanih. [Tvoje ime] ne snosi odgovornost za bilo kakvu štetu, direktnu ili indirektnu, nastalu korišćenjem ili nemogućnošću korišćenja Aplikacije.',
    },
    {
      title: "6. Bez garancije tačnosti",
      text: "Iako se trudimo da pružimo tačne i pouzdane informacije, ne garantujemo potpunost, tačnost ili pouzdanost podataka dostupnih putem Aplikacije, uključujući statistike, rezultate mečeva ili druge informacije.",
    },
    {
      title: "8. Promene uslova",
      text: "Zadržavamo pravo da u bilo kom trenutku izmenimo ove uslove. O svim izmenama korisnici će biti obavešteni unutar Aplikacije ili putem e-mail obaveštenja, ukoliko je primenljivo. Nastavkom korišćenja Aplikacije nakon izmena, smatramo da ste saglasni sa novim uslovima.",
    },
    {
      title: "9. Prestanak korišćenja",
      text: "Zadržavamo pravo da privremeno ili trajno onemogućimo pristup Aplikaciji korisnicima koji krše ove uslove korišćenja ili na bilo koji način ugrožavaju sigurnost, integritet ili funkcionisanje Aplikacije.",
    },
    {
      title: "10. Važeće pravo i nadležnost",
      text: "Ovi uslovi uređuju se zakonima Srbije i svi sporovi proistekli iz korišćenja Aplikacije podležu nadležnim sudovima u Srbiji.",
    },
    {
      title: "11. Kontakt",
      text: "Za pitanja i podršku, kontaktirajte: scopesolutions@gmail.com",
    },
  ];

  return (
    <AppSafeAreaView>
      <GoBackSecondary
        padding={true}
        resetState={false}
        showSave={false}
        title={"Uslovi korišćenja"}
      />
      <ScrollView
        style={{ marginTop: 20, paddingHorizontal: 20 }}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 30 }}
      >
        <CustomText
          style={{ fontSize: 22, marginBottom: 20, letterSpacing: -0.8 }}
          weight="bold"
        >
          Pravni uslovi koriscenja
        </CustomText>
        <CustomText style={{ marginBottom: 10 }}>
          Dobrodošli! Grid aplikacija razvijena je i pruža je Scope Solutions.
        </CustomText>
        <CustomText style={{}}>
          Korišćenjem ove aplikacije, saglasni ste sa sledećim uslovima:
        </CustomText>

        <View style={{ marginVertical: 20 }}>
          {terms.map((item, i) => (
            <TermBox key={i} title={item.title} text={item.text} />
          ))}
        </View>
      </ScrollView>
    </AppSafeAreaView>
  );
};

export default Terms;

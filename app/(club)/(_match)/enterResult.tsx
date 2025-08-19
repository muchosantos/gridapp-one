import AppSafeAreaView from "@/components/shared/AppSafeAreaView";
import GoBackSecondary from "@/components/shared/GoBackSecondary";
import MatchAddResultSheet from "@/components/shared/match/MatchAddResultSheet";

const EnterResult = () => {
  return (
    <AppSafeAreaView>
      <GoBackSecondary padding title="" showSave={false} resetState={false} />

      <MatchAddResultSheet />
    </AppSafeAreaView>
  );
};


export default EnterResult
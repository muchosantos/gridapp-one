import AppSafeAreaView from "@/components/shared/AppSafeAreaView";
import BasicButton from "@/components/shared/BasicButton";
import GoBackSecondary from "@/components/shared/GoBackSecondary";
import MatchAddResultSheet from "@/components/shared/match/MatchAddResultSheet";
import { useEffect, useState } from "react";
import {
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from "react-native";

const EnterResult = () => {
  const [keyboardVisible, setKeyboardVisible] = useState(false);

  useEffect(() => {
    const showSub = Keyboard.addListener("keyboardDidShow", () =>
      setKeyboardVisible(true)
    );
    const hideSub = Keyboard.addListener("keyboardDidHide", () =>
      setKeyboardVisible(false)
    );
    return () => {
      showSub.remove();
      hideSub.remove();
    };
  }, []);

  return (
    <AppSafeAreaView>
      <GoBackSecondary
        padding
        title="Unesite rezultat"
        showSave={false}
        resetState={false}
      />

      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={{ flex: 1 }}
      >
        <ScrollView
          contentContainerStyle={{
            flexGrow: 1,
            paddingHorizontal: 20,
            paddingTop: 50, // centriranje vizuelno kada tastatura nije otvorena
            paddingBottom: 20,
          }}
          keyboardShouldPersistTaps="handled"
        >
          <MatchAddResultSheet />
          <BasicButton
            color="#000"
            title="Unesite rezultat"
            onPress={() => console.log("hello")}
          />
        </ScrollView>
      </KeyboardAvoidingView>
    </AppSafeAreaView>
  );
};

export default EnterResult;

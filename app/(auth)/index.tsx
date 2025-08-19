import AppSafeAreaView from "@/components/shared/AppSafeAreaView";
import CustomText from "@/components/shared/CustomText";
import { isClerkAPIResponseError, useSSO } from "@clerk/clerk-expo";
import { ClerkAPIError } from "@clerk/types";
import * as AuthSession from "expo-auth-session";
import * as WebBrowser from "expo-web-browser";
import React, { useState } from "react";
import { Image, Platform, Pressable, ScrollView, View } from "react-native";

WebBrowser.maybeCompleteAuthSession();

const LoginScreen = () => {
  const { startSSOFlow } = useSSO();
  const [errors, setErrors] = useState<ClerkAPIError[]>([]);

  const handleSignInWithGoogle = async () => {
    try {
      const { createdSessionId, setActive } = await startSSOFlow({
        strategy: "oauth_google",
        redirectUrl: AuthSession.makeRedirectUri(),
      });

      if (createdSessionId) {
        setActive!({ session: createdSessionId });
      } else {
        // no session - uradi nesto
      }
    } catch (error) {
      if (isClerkAPIResponseError(error)) {
        setErrors(error.errors);
      } else {
        // console.log(error);
      }
    }
  };

  const handleSignInWithApple = async () => {
    try {
      const { createdSessionId, setActive } = await startSSOFlow({
        strategy: "oauth_apple",
        redirectUrl: AuthSession.makeRedirectUri(),
      });

      if (createdSessionId) {
        setActive!({ session: createdSessionId });
      } else {
        // nije kreirana sesija, eventualno obradi
      }
    } catch (error) {
      if (isClerkAPIResponseError(error)) {
        setErrors(error.errors);
      } else {
        // console.log(error);
      }
    }
  };

  return (
    <AppSafeAreaView bgColor="#05003F">
      <ScrollView
        showsVerticalScrollIndicator={false}
        style={{ flex: 1 }}
        contentContainerStyle={{
          flexGrow: 1,
          justifyContent: "space-around",
          paddingHorizontal: 20,
        }}
      >
        {/* logo */}
        <View>
          <View
            style={{
              alignItems: "center",
            }}
          >
            <Image
              source={require("../../assets/icons/icon-sec.png")}
              style={{ width: 150, height: 150 }}
              resizeMode="contain"
            />
          </View>

          <View style={{ marginTop: 20 }}>
            <CustomText
              weight="bold"
              style={{
                textAlign: "center",
                fontSize: 40,
                letterSpacing: -1,
                color: "#fff",
              }}
            >
              Grid
            </CustomText>

            <CustomText
              weight="regular"
              style={{
                textAlign: "center",
                letterSpacing: -0.5,
                color: "#f1f1f1",
              }}
            >
              Prijavite se kako biste nastavili.
            </CustomText>
          </View>
        </View>
        <View>
          {/* if errors ... errors.map */}
          {/* <CustomText style={{ color: "#fff" }}>Ovde prikazi errors</CustomText> */}
          <OAuthLoginButton
            background="#fff"
            border="#fff"
            color="#000"
            icon={require("../../assets/icons/google.png")}
            label="Prijava putem Google"
            onPress={() => handleSignInWithGoogle()}
          />

          {Platform.OS === "ios" && (
            <OAuthLoginButton
              background="#000"
              color="#fff"
              border="#fff"
              icon={require("../../assets/icons/apple.png")}
              label="Prijava putem Apple"
              onPress={() => handleSignInWithApple()}
            />
          )}
        </View>
      </ScrollView>
    </AppSafeAreaView>
  );
};

export default LoginScreen;

interface OAuthLoginButtonProps {
  onPress: () => void;
  icon: any;
  label: string;
  border: string;
  background: string;
  color: string;
}

const OAuthLoginButton: React.FC<OAuthLoginButtonProps> = ({
  onPress,
  icon,
  label,
  border,
  background,
  color,
}) => {
  return (
    <Pressable
      onPress={onPress}
      style={{
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: background,
        borderWidth: 1,
        borderColor: border,
        borderRadius: 10,
        paddingVertical: 12,
        paddingHorizontal: 20,
        marginVertical: 6,
      }}
    >
      <View style={{ marginRight: 10 }}>
        {typeof icon === "number" ? (
          <Image
            source={icon}
            style={{ width: 30, height: 30 }}
            resizeMode="contain"
          />
        ) : (
          icon
        )}
      </View>
      <CustomText style={{ fontSize: 14, fontWeight: "600", color: color }}>
        {label}
      </CustomText>
    </Pressable>
  );
};

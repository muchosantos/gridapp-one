// import { clearAdmin } from "@/store/adminSlice";
import { clearAdmin } from "@/store/adminSlice";
import { useClerk } from "@clerk/clerk-expo";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import { useDispatch } from "react-redux";
import { clearPlayer } from "../store/playerSlice";

interface LogoutProps {
  role: string;
}

export const useLogout = ({ role }: LogoutProps) => {
  const { signOut } = useClerk();
  const router = useRouter();
  const dispatch = useDispatch();

  const logout = async () => {
    try {
      await signOut();
      await AsyncStorage.removeItem(`${role}_data`);

      if (role !== "player" && role !== "admin") {
        console.warn("Nepoznata uloga:", role);
        return;
      }

      if (role === "player") {
        dispatch(clearPlayer());
      } else if (role === "admin") {
        dispatch(clearAdmin());
      }

      console.log("🧹 Keš obrisan iz AsyncStorage.");
      router.replace("/(auth)");
    } catch (error) {
      console.log("Greška pri odjavi:", error);
    }
  };

  return logout;
};

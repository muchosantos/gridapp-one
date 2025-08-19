import { TokenCache } from "@clerk/clerk-expo";
import * as SecureStore from "expo-secure-store";
import { Platform } from "react-native";

// // ovde mozda pravi onaj zastoj sto pravi dalje problem ali proveri naknadno
// const createTokenCache = (): TokenCache => {
//   return {
//     getToken: async (key: string) => {
//       try {
//         const item = await SecureStore.getItemAsync(key);
//         if (item) {
//           console.log("key was used");
//         } else {
//           console.log("no values");
//         }

//         return item;
//       } catch (error) {
//         console.log(error);
//       }
//     },

//     saveToken: async (key: string, token: string) => {
//       return SecureStore.setItemAsync(key, token);
//     },
//   };
// };

// export const tokenCache =
//   Platform.OS !== "web" ? createTokenCache() : undefined;


const createTokenCache = (): TokenCache => {
  return {
    getToken: async (key: string): Promise<string | null> => {
      try {
        const token = await SecureStore.getItemAsync(key);
        return token ?? null;
      } catch (error) {
        // U produkciji možeš dodati neki monitoring ovde (npr. Sentry)
        return null;
      }
    },

    saveToken: async (key: string, token: string): Promise<void> => {
      try {
        await SecureStore.setItemAsync(key, token);
      } catch (error) {
        // Opcionalno: loguj ili reportuj error u monitoring servis
      }
    },
  };
};

export const tokenCache = Platform.OS !== "web" ? createTokenCache() : undefined;

import { useEffect } from "react";
import { ActivityIndicator, View } from "react-native";
import { Stack, useRouter, useSegments } from "expo-router";
import { StatusBar } from "expo-status-bar";
import {
  useFonts,
  Poppins_400Regular,
  Poppins_500Medium,
  Poppins_600SemiBold,
} from "@expo-google-fonts/poppins";
import { AuthProvider, useAuth } from "..//auth";
import { colors } from "..//theme";

function Guardia() {
  const { user, cargando } = useAuth();
  const segmentos = useSegments();
  const router = useRouter();
  const enAcceso = ["login", "register", "reset"].includes(
    segmentos[0] as string,
  );

  useEffect(() => {
    if (cargando) return;
    if (!user && !enAcceso) router.replace("/login");
    if (user && enAcceso) router.replace("/");
  }, [user, cargando, enAcceso, router]);

  return (
    <>
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: colors.fondo },
        }}
      />
      {cargando && (
        <View
          style={{
            position: "absolute",
            top: 0,
            bottom: 0,
            left: 0,
            right: 0,
            backgroundColor: colors.fondo,
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <ActivityIndicator size="large" color={colors.dorado} />
        </View>
      )}
    </>
  );
}

export default function RootLayout() {
  const [fuentesListas] = useFonts({
    Poppins_400Regular,
    Poppins_500Medium,
    Poppins_600SemiBold,
  });
  if (!fuentesListas) return null;
  return (
    <AuthProvider>
      <StatusBar style="dark" />
      <Guardia />
    </AuthProvider>
  );
}

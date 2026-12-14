import { Tabs } from "expo-router";
import { Icon } from "../../Icon";
import { colors, fuentes } from "../../theme";

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: "#705510",
        tabBarInactiveTintColor: colors.gris,
        tabBarLabelStyle: { fontFamily: fuentes.media, fontSize: 12 },
        tabBarStyle: {
          backgroundColor: colors.blanco,
          borderTopColor: colors.bordeSuave,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Inicio",
          tabBarIcon: ({ color }) => (
            <Icon name="home" size={22} color={color as string} />
          ),
        }}
      />
      <Tabs.Screen
        name="reportes"
        options={{
          title: "Reportes",
          tabBarIcon: ({ color }) => (
            <Icon name="list" size={22} color={color as string} />
          ),
        }}
      />
      <Tabs.Screen
        name="perfil"
        options={{
          title: "Perfil",
          tabBarIcon: ({ color }) => (
            <Icon name="person" size={22} color={color as string} />
          ),
        }}
      />
    </Tabs>
  );
}

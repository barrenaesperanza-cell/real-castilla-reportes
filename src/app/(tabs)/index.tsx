import { View, ScrollView, Pressable } from "react-native";
import { useRouter } from "expo-router";
import { useAuth } from "../../auth";
import { useReportes } from "../../reportes";
import { categorias } from "../../datos";
import { Encabezado, ListaReportes, TarjetaReporte } from "../../componentes";
import { BotonPrimario, T } from "../../ui";
import { Icon } from "../../Icon";
import { colors, fuentes } from "../../theme";

export default function Inicio() {
  const { perfil } = useAuth();
  const router = useRouter();
  const { reportes } = useReportes();

  if (perfil?.rol === "personal") {
    return (
      <View style={{ flex: 1, backgroundColor: colors.fondo }}>
        <Encabezado
          sub="Personal · Real Castilla"
          titulo="Panel de mantenimiento"
        />
        <ListaReportes inicial="Pendientes" conCategoria />
      </View>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: colors.fondo }}>
      <Encabezado
        sub="Real Castilla Reportes"
        titulo={`Hola, ${perfil?.nombre ?? ""}`}
      />
      <ScrollView
        contentContainerStyle={{ padding: 20, paddingBottom: 32, gap: 16 }}
      >
        <BotonPrimario
          titulo="Nuevo reporte"
          onPress={() => router.push("/nuevo")}
        />
        <View>
          <T
            style={{
              fontFamily: fuentes.negrita,
              fontSize: 16,
              marginBottom: 8,
            }}
          >
            Categorías
          </T>
          <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8 }}>
            {categorias.map((c, i) => (
              <Pressable
                key={c.label}
                accessibilityRole="button"
                onPress={() =>
                  router.push({
                    pathname: "/nuevo",
                    params: { tipo: String(i) },
                  })
                }
                style={{
                  width: "31%",
                  minHeight: 84,
                  backgroundColor: colors.blanco,
                  borderRadius: 12,
                  borderWidth: 1,
                  borderColor: colors.bordeSuave,
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 4,
                  padding: 6,
                }}
              >
                <Icon name={c.icono} size={24} color="#826317" />
                <T style={{ textAlign: "center", fontSize: 12 }}>{c.label}</T>
              </Pressable>
            ))}
          </View>
        </View>
        <View style={{ gap: 8 }}>
          <T style={{ fontFamily: fuentes.negrita, fontSize: 16 }}>
            Reportes recientes
          </T>
          {reportes.length === 0 && (
            <T style={{ color: colors.gris }}>Aún no tienes reportes.</T>
          )}
          {reportes.slice(0, 2).map((r) => (
            <TarjetaReporte
              key={r.id}
              r={r}
              onPress={() =>
                router.push({ pathname: "/reporte/[id]", params: { id: r.id } })
              }
            />
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

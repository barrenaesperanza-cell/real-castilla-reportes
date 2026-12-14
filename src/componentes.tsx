import { ReactNode, useState } from "react";
import { View, Pressable, ScrollView, ActivityIndicator } from "react-native";
import {
  SafeAreaView,
  useSafeAreaInsets,
} from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { colors, fuentes } from "./theme";
import { T } from "./ui";
import { Icon } from "./Icon";
import { categorias, estados, Estado, Reporte, folio, fecha } from "./datos";
import { useReportes } from "./reportes";

export const tarjeta = {
  backgroundColor: colors.blanco,
  borderRadius: 12,
  borderWidth: 1,
  borderColor: colors.bordeSuave,
  padding: 12,
} as const;

export function Fondo({ children }: { children: ReactNode }) {
  return (
    <SafeAreaView
      edges={["top"]}
      style={{ flex: 1, backgroundColor: colors.fondo }}
    >
      {children}
    </SafeAreaView>
  );
}

export function Encabezado({ sub, titulo }: { sub: string; titulo: string }) {
  const insets = useSafeAreaInsets();
  return (
    <View
      style={{
        backgroundColor: colors.oscuro,
        paddingTop: insets.top + 16,
        paddingBottom: 20,
        paddingHorizontal: 20,
      }}
    >
      <T
        style={{ color: "#efd37b", fontFamily: fuentes.media, marginBottom: 4 }}
      >
        {sub}
      </T>
      <T
        style={{
          color: colors.blanco,
          fontFamily: fuentes.negrita,
          fontSize: 25,
        }}
      >
        {titulo}
      </T>
    </View>
  );
}

export function Titulo({ texto }: { texto: string }) {
  return (
    <T
      style={{
        fontFamily: fuentes.negrita,
        fontSize: 25,
        color: colors.oscuro,
      }}
      accessibilityRole="header"
    >
      {texto}
    </T>
  );
}

export function Volver({ onPress }: { onPress: () => void }) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      style={{
        minHeight: 44,
        flexDirection: "row",
        alignItems: "center",
        gap: 4,
      }}
    >
      <Icon name="back" size={18} />
      <T style={{ fontFamily: fuentes.media, color: colors.enlace }}>Volver</T>
    </Pressable>
  );
}

export function Etiqueta({ estado }: { estado: Estado }) {
  return (
    <View
      style={{
        flexDirection: "row",
        alignItems: "center",
        gap: 6,
        borderRadius: 20,
        paddingHorizontal: 10,
        paddingVertical: 4,
        backgroundColor: colors.estado[estado] + "29",
      }}
    >
      <View
        style={{
          width: 8,
          height: 8,
          borderRadius: 4,
          backgroundColor: colors.estado[estado],
        }}
      />
      <T
        style={{
          fontFamily: fuentes.negrita,
          fontSize: 12,
          color: colors.oscuro,
        }}
      >
        {estado}
      </T>
    </View>
  );
}

export function Chip({
  titulo,
  activo,
  onPress,
}: {
  titulo: string;
  activo: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityState={{ selected: activo }}
      style={{
        minHeight: 44,
        paddingHorizontal: 12,
        borderRadius: 22,
        borderWidth: 1,
        justifyContent: "center",
        borderColor: activo ? colors.dorado : "#ded7ca",
        backgroundColor: activo ? colors.dorado : colors.blanco,
      }}
    >
      <T style={{ fontFamily: fuentes.media, color: colors.oscuro }}>
        {titulo}
      </T>
    </Pressable>
  );
}

export function TarjetaReporte({
  r,
  onPress,
}: {
  r: Reporte;
  onPress: () => void;
}) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      style={[tarjeta, { gap: 6 }]}
    >
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
          gap: 8,
        }}
      >
        <T style={{ fontFamily: fuentes.negrita }}>{folio(r.id)}</T>
        <Etiqueta estado={r.estado} />
      </View>
      <T>
        {categorias[r.tipo]?.label} · {r.ubicacion}
      </T>
      <T style={{ color: colors.gris }}>{fecha(r.creadoEn)}</T>
    </Pressable>
  );
}

export function ListaReportes({
  inicial,
  conCategoria,
}: {
  inicial: string;
  conCategoria: boolean;
}) {
  const router = useRouter();
  const { reportes, cargando, error } = useReportes();
  const [filtro, setFiltro] = useState(inicial);
  const [cat, setCat] = useState<number | null>(null);
  const opciones = [
    ...(conCategoria ? ["Pendientes"] : []),
    "Todos",
    ...estados,
  ];
  const lista = reportes.filter(
    (r) =>
      (filtro === "Todos" ||
        (filtro === "Pendientes"
          ? r.estado !== "Resuelto"
          : r.estado === filtro)) &&
      (cat === null || r.tipo === cat),
  );

  return (
    <ScrollView
      contentContainerStyle={{ padding: 20, paddingBottom: 32, gap: 12 }}
    >
      {conCategoria && (
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ gap: 6 }}
        >
          <Chip
            titulo="Todas las categorías"
            activo={cat === null}
            onPress={() => setCat(null)}
          />
          {categorias.map((c, i) => (
            <Chip
              key={c.label}
              titulo={c.label}
              activo={cat === i}
              onPress={() => setCat(i)}
            />
          ))}
        </ScrollView>
      )}
      <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 6 }}>
        {opciones.map((o) => (
          <Chip
            key={o}
            titulo={o}
            activo={filtro === o}
            onPress={() => setFiltro(o)}
          />
        ))}
      </View>
      {cargando && <ActivityIndicator color={colors.dorado} />}
      {!!error && <T>{error}</T>}
      {!cargando && !error && !lista.length && (
        <View style={tarjeta}>
          <T>No hay reportes con estos filtros.</T>
        </View>
      )}
      {lista.map((r) => (
        <TarjetaReporte
          key={r.id}
          r={r}
          onPress={() =>
            router.push({ pathname: "/reporte/[id]", params: { id: r.id } })
          }
        />
      ))}
    </ScrollView>
  );
}

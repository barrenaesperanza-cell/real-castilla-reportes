import { useEffect, useState } from "react";
import { View, ScrollView, Alert, ActivityIndicator } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import {
  arrayUnion,
  deleteDoc,
  doc,
  onSnapshot,
  updateDoc,
} from "firebase/firestore";
import { db } from "../../firebase";
import { useAuth } from "../../auth";
import {
  categorias,
  estados,
  Estado,
  Reporte,
  folio,
  fecha,
} from "../../datos";
import {
  Chip,
  Etiqueta,
  Fondo,
  Titulo,
  Volver,
  tarjeta,
} from "../../componentes";
import { BotonPrimario, Campo, T } from "../../ui";
import { colors, fuentes } from "../../theme";

export default function Detalle() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { user, perfil } = useAuth();
  const [r, setR] = useState<Reporte | null>(null);
  const [carga, setCarga] = useState<"cargando" | "listo" | "noexiste">(
    "cargando",
  );
  const [nuevo, setNuevo] = useState<Estado | null>(null);
  const [nota, setNota] = useState("");
  const [mensaje, setMensaje] = useState("");
  const [ocupado, setOcupado] = useState(false);

  useEffect(() => {
    if (!id) return undefined;
    return onSnapshot(
      doc(db, "reportes", id),
      (snap) => {
        if (snap.exists()) {
          setR({ id: snap.id, ...snap.data() } as Reporte);
          setCarga("listo");
        } else {
          setR(null);
          setCarga("noexiste");
        }
      },
      () => setCarga("noexiste"),
    );
  }, [id]);

  const personal = perfil?.rol === "personal";
  const dueno = !personal && !!r && r.uid === user?.uid;

  async function guardar() {
    if (!r) return;
    const texto = nota.trim();
    const elegido = nuevo ?? r.estado;
    if (elegido === r.estado && !texto) {
      setMensaje("Cambia el estado o escribe una nota.");
      return;
    }
    setOcupado(true);
    setMensaje("");
    try {
      await updateDoc(doc(db, "reportes", r.id), {
        estado: elegido,
        confirmado:
          elegido === "Resuelto" && r.estado === "Resuelto"
            ? !!r.confirmado
            : false,
        historial: arrayUnion({
          estado: elegido,
          fecha: Date.now(),
          nota: texto,
        }),
      });
      setNota("");
      setNuevo(null);
      setMensaje("Actualización guardada.");
    } catch {
      setMensaje("No se pudo guardar. Revisa tu conexión.");
    } finally {
      setOcupado(false);
    }
  }

  async function confirmar() {
    if (!r) return;
    try {
      await updateDoc(doc(db, "reportes", r.id), { confirmado: true });
      setMensaje("Gracias por confirmar la resolución.");
    } catch {
      setMensaje("No se pudo confirmar.");
    }
  }

  function cancelar() {
    if (!r) return;
    Alert.alert(
      "Cancelar reporte",
      "¿Seguro que quieres cancelar este reporte? Esta acción no se puede deshacer.",
      [
        { text: "No", style: "cancel" },
        {
          text: "Sí, cancelar",
          style: "destructive",
          onPress: async () => {
            try {
              await deleteDoc(doc(db, "reportes", r.id));
              router.back();
            } catch {
              setMensaje("No se pudo cancelar el reporte.");
            }
          },
        },
      ],
    );
  }

  if (carga !== "listo" || !r) {
    return (
      <Fondo>
        <View style={{ padding: 20, gap: 12 }}>
          <Volver onPress={() => router.back()} />
          {carga === "cargando" ? (
            <ActivityIndicator color={colors.dorado} />
          ) : (
            <T>Este reporte ya no existe o no tienes acceso.</T>
          )}
        </View>
      </Fondo>
    );
  }

  return (
    <Fondo>
      <ScrollView
        contentContainerStyle={{ padding: 20, paddingBottom: 40, gap: 16 }}
        keyboardShouldPersistTaps="handled"
      >
        <Volver onPress={() => router.back()} />
        <Titulo texto={`Reporte ${folio(r.id)}`} />
        <View style={[tarjeta, { gap: 8, padding: 16 }]}>
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "center",
              gap: 8,
            }}
          >
            <T style={{ fontFamily: fuentes.negrita, flex: 1 }}>
              {categorias[r.tipo]?.label}
            </T>
            <Etiqueta estado={r.estado} />
          </View>
          <T>{r.ubicacion}</T>
          <T>{r.descripcion}</T>
        </View>

        <View>
          <T
            style={{
              fontFamily: fuentes.negrita,
              fontSize: 16,
              marginBottom: 12,
            }}
          >
            Historial
          </T>
          {[...r.historial].reverse().map((e, i) => (
            <View
              key={i}
              style={{ flexDirection: "row", gap: 12, marginBottom: 14 }}
            >
              <View
                style={{
                  width: 12,
                  height: 12,
                  borderRadius: 6,
                  marginTop: 4,
                  backgroundColor: colors.estado[e.estado],
                }}
              />
              <View style={{ flex: 1 }}>
                <T style={{ fontFamily: fuentes.negrita }}>{e.estado}</T>
                <T style={{ color: colors.gris }}>{fecha(e.fecha)}</T>
                {!!e.nota && <T style={{ marginTop: 2 }}>{e.nota}</T>}
              </View>
            </View>
          ))}
        </View>

        {!!mensaje && (
          <T accessibilityRole="alert" style={{ fontFamily: fuentes.media }}>
            {mensaje}
          </T>
        )}

        {personal && (
          <View style={[tarjeta, { gap: 12, padding: 16 }]}>
            <T style={{ fontFamily: fuentes.media }}>Cambiar estado</T>
            <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 6 }}>
              {estados.map((s) => (
                <Chip
                  key={s}
                  titulo={s}
                  activo={(nuevo ?? r.estado) === s}
                  onPress={() => setNuevo(s)}
                />
              ))}
            </View>
            <Campo
              etiqueta="Nota de retroalimentación"
              value={nota}
              onChangeText={setNota}
              multiline
              numberOfLines={3}
              textAlignVertical="top"
              maxLength={800}
            />
            <BotonPrimario
              titulo="Guardar actualización"
              onPress={guardar}
              cargando={ocupado}
            />
          </View>
        )}

        {dueno &&
          r.estado === "Resuelto" &&
          (r.confirmado ? (
            <T style={{ fontFamily: fuentes.negrita }}>
              Resolución confirmada.
            </T>
          ) : (
            <BotonPrimario
              titulo="Confirmar que fue resuelto"
              onPress={confirmar}
            />
          ))}
        {dueno && r.estado === "Recibido" && (
          <BotonPrimario titulo="Cancelar reporte" onPress={cancelar} />
        )}
      </ScrollView>
    </Fondo>
  );
}

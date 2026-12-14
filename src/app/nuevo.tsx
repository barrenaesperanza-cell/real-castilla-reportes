import { useState } from "react";
import { View, ScrollView, Switch } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { collection, doc, setDoc } from "firebase/firestore";
import { db } from "../firebase";
import { useAuth } from "../auth";
import { categorias } from "../datos";
import { Chip, Fondo, Titulo, Volver } from "../componentes";
import { BotonPrimario, Campo, T } from "../ui";
import { colors, fuentes } from "../theme";

export default function Nuevo() {
  const { user } = useAuth();
  const router = useRouter();
  const params = useLocalSearchParams<{ tipo?: string }>();
  const [tipo, setTipo] = useState<number | null>(
    params.tipo !== undefined ? Number(params.tipo) : null,
  );
  const [calle, setCalle] = useState("");
  const [casa, setCasa] = useState("");
  const [comun, setComun] = useState(false);
  const [referencia, setReferencia] = useState("");
  const [vecino, setVecino] = useState("");
  const [desc, setDesc] = useState("");
  const [mensaje, setMensaje] = useState("");
  const [enviando, setEnviando] = useState(false);

  async function enviar() {
    if (!user) return;
    if (tipo === null) {
      setMensaje("Selecciona el tipo de incidencia.");
      return;
    }
    let ubicacion: string;
    if (tipo === 4) {
      if (!vecino.trim()) {
        setMensaje("Escribe el número de casa del vecino.");
        return;
      }
      ubicacion = `Casa del vecino: ${vecino.trim()}`;
    } else {
      if (!calle.trim() || !(comun ? referencia.trim() : casa.trim())) {
        setMensaje("Completa los campos requeridos.");
        return;
      }
      ubicacion = comun
        ? `${calle.trim()} · Área común: ${referencia.trim()}`
        : `${calle.trim()}, casa ${casa.trim()}`;
    }
    if (!desc.trim()) {
      setMensaje("Escribe una descripción.");
      return;
    }

    setEnviando(true);
    setMensaje("");
    try {
      const nuevoDoc = doc(collection(db, "reportes"));
      const ahora = Date.now();
      await setDoc(nuevoDoc, {
        uid: user.uid,
        tipo,
        ubicacion,
        descripcion: desc.trim(),
        estado: "Recibido",
        confirmado: false,
        creadoEn: ahora,
        historial: [
          {
            estado: "Recibido",
            fecha: ahora,
            nota: "Se registró la incidencia.",
          },
        ],
      });
      router.replace({
        pathname: "/reporte/[id]",
        params: { id: nuevoDoc.id },
      });
    } catch {
      setMensaje("No se pudo enviar el reporte. Revisa tu conexión.");
      setEnviando(false);
    }
  }

  return (
    <Fondo>
      <ScrollView
        contentContainerStyle={{ padding: 20, paddingBottom: 40 }}
        keyboardShouldPersistTaps="handled"
      >
        <Volver onPress={() => router.back()} />
        <Titulo texto="Nuevo reporte" />
        <T
          style={{ fontFamily: fuentes.media, marginTop: 16, marginBottom: 6 }}
        >
          Tipo de incidencia
        </T>
        <View
          style={{
            flexDirection: "row",
            flexWrap: "wrap",
            gap: 6,
            marginBottom: 16,
          }}
        >
          {categorias.map((c, i) => (
            <Chip
              key={c.label}
              titulo={c.label}
              activo={tipo === i}
              onPress={() => {
                setTipo(i);
                setComun(false);
              }}
            />
          ))}
        </View>
        {tipo === 4 ? (
          <Campo
            etiqueta="Número de casa del vecino"
            value={vecino}
            onChangeText={setVecino}
            maxLength={25}
          />
        ) : (
          <>
            <Campo
              etiqueta="Calle o privada"
              value={calle}
              onChangeText={setCalle}
              maxLength={100}
              placeholder="Ej. Privada 3"
            />
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                gap: 8,
                marginBottom: 16,
                minHeight: 44,
              }}
            >
              <Switch
                value={comun}
                onValueChange={setComun}
                trackColor={{ true: colors.dorado, false: "#ccc" }}
                thumbColor={colors.blanco}
              />
              <T style={{ flex: 1 }}>La incidencia está en un área común</T>
            </View>
            {comun ? (
              <Campo
                etiqueta="Ubicación o área de referencia"
                value={referencia}
                onChangeText={setReferencia}
                maxLength={120}
                placeholder="Ej. Frente al parque"
              />
            ) : (
              <Campo
                etiqueta="Número de casa"
                value={casa}
                onChangeText={setCasa}
                maxLength={25}
                placeholder="Ej. 128"
              />
            )}
          </>
        )}
        <Campo
          etiqueta="Descripción"
          value={desc}
          onChangeText={setDesc}
          multiline
          numberOfLines={4}
          textAlignVertical="top"
          maxLength={1200}
          placeholder="Describe qué pasó"
        />
        {!!mensaje && (
          <T style={{ marginBottom: 12 }} accessibilityRole="alert">
            {mensaje}
          </T>
        )}
        <BotonPrimario
          titulo="Enviar reporte"
          onPress={enviar}
          cargando={enviando}
        />
      </ScrollView>
    </Fondo>
  );
}

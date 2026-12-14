import { useState } from "react";
import { useRouter } from "expo-router";
import { Pantalla, Marca, Campo, BotonPrimario, Enlace, T } from "../ui";
import { useAuth, mensajeError } from "../auth";
import { fuentes } from "../theme";

export default function Registro() {
  const { registrar } = useAuth();
  const router = useRouter();
  const [nombre, setNombre] = useState("");
  const [correo, setCorreo] = useState("");
  const [clave, setClave] = useState("");
  const [mensaje, setMensaje] = useState("");
  const [enviando, setEnviando] = useState(false);

  async function crear() {
    if (!nombre.trim()) {
      setMensaje("Escribe tu nombre.");
      return;
    }
    if (!correo.trim() || !clave) {
      setMensaje("Completa todos los campos.");
      return;
    }
    setEnviando(true);
    setMensaje("");
    try {
      await registrar(nombre.trim(), correo.trim(), clave);
    } catch (e) {
      setMensaje(mensajeError(e));
    } finally {
      setEnviando(false);
    }
  }

  return (
    <Pantalla>
      <Marca />
      <T
        style={{ fontFamily: fuentes.negrita, fontSize: 18, marginBottom: 16 }}
      >
        Crear cuenta de residente
      </T>
      <Campo
        etiqueta="Nombre"
        value={nombre}
        onChangeText={setNombre}
        maxLength={60}
        autoComplete="given-name"
      />
      <Campo
        etiqueta="Correo electrónico"
        value={correo}
        onChangeText={setCorreo}
        keyboardType="email-address"
        autoCapitalize="none"
        autoComplete="email"
      />
      <Campo
        etiqueta="Contraseña (mínimo 6 caracteres)"
        value={clave}
        onChangeText={setClave}
        secureTextEntry
        autoCapitalize="none"
      />
      <BotonPrimario
        titulo="Crear cuenta"
        onPress={crear}
        cargando={enviando}
      />
      {!!mensaje && (
        <T style={{ marginTop: 12 }} accessibilityRole="alert">
          {mensaje}
        </T>
      )}
      <Enlace titulo="Volver a iniciar sesión" onPress={() => router.back()} />
    </Pantalla>
  );
}

import { useState } from "react";
import { useRouter } from "expo-router";
import { Pantalla, Marca, Campo, BotonPrimario, Enlace, T } from "../ui";
import { useAuth, mensajeError } from "../auth";
import { fuentes } from "../theme";

export default function Recuperar() {
  const { recuperar } = useAuth();
  const router = useRouter();
  const [correo, setCorreo] = useState("");
  const [mensaje, setMensaje] = useState("");
  const [enviando, setEnviando] = useState(false);

  async function enviar() {
    if (!correo.trim()) {
      setMensaje("Escribe tu correo.");
      return;
    }
    setEnviando(true);
    setMensaje("");
    try {
      await recuperar(correo.trim());
      setMensaje(
        "Si el correo está registrado, recibirás un enlace para restablecer tu contraseña.",
      );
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
        Recuperar contraseña
      </T>
      <Campo
        etiqueta="Correo electrónico"
        value={correo}
        onChangeText={setCorreo}
        keyboardType="email-address"
        autoCapitalize="none"
      />
      <BotonPrimario
        titulo="Enviar enlace"
        onPress={enviar}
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

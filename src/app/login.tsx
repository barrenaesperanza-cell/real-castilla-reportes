import { useState } from "react";
import { useRouter } from "expo-router";
import { Pantalla, Marca, Campo, BotonPrimario, Enlace, T } from "../ui";
import { useAuth, mensajeError } from "..//auth";

export default function Login() {
  const { login } = useAuth();
  const router = useRouter();
  const [correo, setCorreo] = useState("");
  const [clave, setClave] = useState("");
  const [mensaje, setMensaje] = useState("");
  const [enviando, setEnviando] = useState(false);

  async function entrar() {
    if (!correo.trim() || !clave) {
      setMensaje("Escribe tu correo y contraseña.");
      return;
    }
    setEnviando(true);
    setMensaje("");
    try {
      await login(correo.trim(), clave);
    } catch (e) {
      setMensaje(mensajeError(e));
    } finally {
      setEnviando(false);
    }
  }

  return (
    <Pantalla>
      <Marca />
      <Campo
        etiqueta="Correo electrónico"
        value={correo}
        onChangeText={setCorreo}
        keyboardType="email-address"
        autoCapitalize="none"
        autoComplete="email"
        placeholder="nombre@correo.com"
      />
      <Campo
        etiqueta="Contraseña"
        value={clave}
        onChangeText={setClave}
        secureTextEntry
        autoCapitalize="none"
        placeholder="••••••••"
      />
      <BotonPrimario
        titulo="Iniciar sesión"
        onPress={entrar}
        cargando={enviando}
      />
      {!!mensaje && (
        <T style={{ marginTop: 12 }} accessibilityRole="alert">
          {mensaje}
        </T>
      )}
      <Enlace
        titulo="¿Olvidaste tu contraseña?"
        onPress={() => router.push("/reset")}
      />
      <Enlace
        titulo="Crear cuenta de residente"
        onPress={() => router.push("/register")}
      />
    </Pantalla>
  );
}

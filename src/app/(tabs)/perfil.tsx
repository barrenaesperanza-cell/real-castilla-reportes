import { View } from "react-native";
import { useAuth } from "../../auth";
import { Fondo, Titulo, tarjeta } from "../../componentes";
import { BotonPrimario, T } from "../../ui";
import { fuentes, colors } from "../../theme";

export default function Perfil() {
  const { perfil, salir } = useAuth();
  return (
    <Fondo>
      <View style={{ padding: 20, gap: 16 }}>
        <Titulo texto="Perfil" />
        <View style={[tarjeta, { gap: 8, padding: 16 }]}>
          <T style={{ fontFamily: fuentes.negrita, fontSize: 16 }}>
            {perfil?.nombre}
          </T>
          <T style={{ color: colors.gris }}>{perfil?.correo}</T>
          <T>
            Rol:{" "}
            {perfil?.rol === "personal"
              ? "Personal de administración y mantenimiento"
              : "Residente"}
          </T>
        </View>
        <BotonPrimario titulo="Cerrar sesión" onPress={salir} />
      </View>
    </Fondo>
  );
}

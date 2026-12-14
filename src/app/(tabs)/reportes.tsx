import { View } from "react-native";
import { useAuth } from "../../auth";
import { Fondo, ListaReportes, Titulo } from "../../componentes";

export default function Reportes() {
  const { perfil } = useAuth();
  const personal = perfil?.rol === "personal";
  return (
    <Fondo>
      <View style={{ paddingHorizontal: 20, paddingTop: 20 }}>
        <Titulo texto={personal ? "Reportes" : "Mis reportes"} />
      </View>
      <ListaReportes
        inicial={personal ? "Pendientes" : "Todos"}
        conCategoria={personal}
      />
    </Fondo>
  );
}

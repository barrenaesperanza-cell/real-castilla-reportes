import { ReactNode } from "react";
import {
  Text,
  TextInput,
  Pressable,
  View,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  TextInputProps,
  TextStyle,
  StyleProp,
  ActivityIndicator,
} from "react-native";
import { colors, fuentes } from "./theme";
import { Icon } from "./Icon";

export function T({
  children,
  style,
  ...rest
}: { children: ReactNode; style?: StyleProp<TextStyle> } & Record<
  string,
  unknown
>) {
  return (
    <Text
      style={[
        { fontFamily: fuentes.regular, color: colors.texto, fontSize: 14 },
        style,
      ]}
      {...rest}
    >
      {children}
    </Text>
  );
}

export function Pantalla({ children }: { children: ReactNode }) {
  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: colors.fondo }}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <ScrollView
        contentContainerStyle={{
          flexGrow: 1,
          justifyContent: "center",
          padding: 28,
        }}
        keyboardShouldPersistTaps="handled"
      >
        {children}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

export function Marca() {
  return (
    <View style={{ alignItems: "center", marginBottom: 32 }}>
      <View
        style={{
          width: 72,
          height: 72,
          borderRadius: 20,
          backgroundColor: colors.dorado,
          alignItems: "center",
          justifyContent: "center",
          marginBottom: 16,
        }}
      >
        <Icon name="shield" size={41} />
      </View>
      <T
        style={{
          fontFamily: fuentes.negrita,
          fontSize: 25,
          color: colors.oscuro,
        }}
      >
        Real Castilla Reportes
      </T>
      <T style={{ color: colors.gris, marginTop: 4 }}>
        Reportes de la comunidad
      </T>
    </View>
  );
}

export function Campo({
  etiqueta,
  ...props
}: { etiqueta: string } & TextInputProps) {
  return (
    <View style={{ marginBottom: 16 }}>
      <T style={{ fontFamily: fuentes.media, marginBottom: 6 }}>{etiqueta}</T>
      <TextInput
        placeholderTextColor="#8a8a8a"
        accessibilityLabel={etiqueta}
        style={{
          minHeight: 44,
          borderWidth: 1,
          borderColor: colors.borde,
          borderRadius: 12,
          backgroundColor: colors.blanco,
          paddingHorizontal: 12,
          paddingVertical: 8,
          fontFamily: fuentes.regular,
          fontSize: 14,
          color: colors.texto,
        }}
        {...props}
      />
    </View>
  );
}

export function BotonPrimario({
  titulo,
  onPress,
  cargando,
}: {
  titulo: string;
  onPress: () => void;
  cargando?: boolean;
}) {
  return (
    <Pressable
      onPress={onPress}
      disabled={cargando}
      accessibilityRole="button"
      style={{
        minHeight: 44,
        borderRadius: 12,
        backgroundColor: colors.dorado,
        alignItems: "center",
        justifyContent: "center",
        paddingHorizontal: 16,
        opacity: cargando ? 0.6 : 1,
      }}
    >
      {cargando ? (
        <ActivityIndicator color={colors.oscuro} />
      ) : (
        <T style={{ fontFamily: fuentes.negrita, color: colors.oscuro }}>
          {titulo}
        </T>
      )}
    </Pressable>
  );
}

export function Enlace({
  titulo,
  onPress,
}: {
  titulo: string;
  onPress: () => void;
}) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="link"
      style={{ minHeight: 44, alignItems: "center", justifyContent: "center" }}
    >
      <T style={{ fontFamily: fuentes.media, color: colors.enlace }}>
        {titulo}
      </T>
    </Pressable>
  );
}

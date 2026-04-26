import { StyleSheet } from "react-native";

export const COLORS = {
  fondo: "#F4F6FA",
  blanco: "#FFFFFF",
  textoOscuro: "#1A1A2E",
  textoGris: "#888888",
  borde: "#E0E0E0",
  primario: "#6C63FF",
  inputFondo: "#FAFAFA",
  azul: "#3B82F6",
  verde: "#10B981",
  amarillo: "#F59E0B",
  rojo: "#EF4444",
};

export const globalStyles = StyleSheet.create({
  pantalla: {
    flex: 1,
    backgroundColor: COLORS.fondo,
  },
});

export const headerStyles = StyleSheet.create({
  contenedor: {
    alignItems: "center",
    paddingTop: 52,
    paddingBottom: 16,
    backgroundColor: COLORS.fondo,
  },
  titulo: {
    fontSize: 28,
    fontWeight: "800",
    color: COLORS.textoOscuro,
    textAlign: "center",
  },
  subtitulo: {
    fontSize: 14,
    color: COLORS.textoGris,
    marginTop: 4,
    textAlign: "center",
  },
});
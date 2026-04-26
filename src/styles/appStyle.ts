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
export const formStyles = StyleSheet.create({
  tarjeta: {
    backgroundColor: COLORS.blanco,
    marginHorizontal: 16,
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  seccionTitulo: {
    fontSize: 13,
    fontWeight: "700",
    color: COLORS.textoGris,
    letterSpacing: 1,
    textTransform: "uppercase",
    marginBottom: 14,
  },
  etiqueta: {
    fontSize: 14,
    fontWeight: "600",
    color: COLORS.textoOscuro,
    marginBottom: 6,
  },
  input: {
    borderWidth: 1,
    borderColor: COLORS.borde,
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 16,
    color: COLORS.textoOscuro,
    backgroundColor: COLORS.inputFondo,
    marginBottom: 14,
  },
  botonCalcular: {
    backgroundColor: COLORS.primario,
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: "center",
    marginTop: 4,
  },
  botonCalcularTexto: {
    color: COLORS.blanco,
    fontSize: 16,
    fontWeight: "700",
  },
});
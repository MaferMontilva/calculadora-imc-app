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
export const resultadoStyles = StyleSheet.create({
  tarjeta: {
    borderWidth: 1,
    borderRadius: 14,
    padding: 16,
    marginHorizontal: 16,
    marginBottom: 16,
  },

  nombre: {
    fontSize: 15,
    marginBottom: 8,
    color: "#6B7280",
  },

  valorIMC: {
    fontSize: 34,
    fontWeight: "bold",
    marginBottom: 10,
  },

  chip: {
    alignSelf: "flex-start",
    borderRadius: 16,
    paddingHorizontal: 14,
    paddingVertical: 6,
    marginBottom: 16,
  },

  chipTexto: {
    fontSize: 16,
    fontWeight: "600",
  },

  barraBase: {
    height: 6,
    backgroundColor: "#E5E7EB",
    borderRadius: 10,
    overflow: "hidden",
    marginBottom: 16,
  },

  barraProgreso: {
  height: "100%",
  borderRadius: 10,
 },

  botonAgregar: {
    borderWidth: 1.5,
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: "center",
    justifyContent: "center",
  },

  botonAgregarTexto: {
    fontSize: 16,
    fontWeight: "600",
  },

  /* BAJO PESO */
  tarjetaBajoPeso: {
    backgroundColor: "#EFF6FF",
    borderColor: "#93C5FD",
  },
  valorBajoPeso: {
    color: "#2563EB",
  },
  chipBajoPeso: {
    backgroundColor: "#3B82F6",
  },
  botonBajoPeso: {
    borderColor: "#3B82F6",
    backgroundColor: "#EFF6FF",
  },
  botonTextoBajoPeso: {
    color: "#2563EB",
  },
  barraBajoPeso: {
    backgroundColor: "#3B82F6",
  },

  /* PESO NORMAL */
  tarjetaPesoNormal: {
    backgroundColor: "#ECFDF5",
    borderColor: "#A7F3D0",
  },
  valorPesoNormal: {
    color: "#10B981",
  },
  chipPesoNormal: {
    backgroundColor: "#D1FAE5",
  },
  botonPesoNormal: {
    borderColor: "#6EE7B7",
    backgroundColor: "#ECFDF5",
  },
  botonTextoPesoNormal: {
    color: "#10B981",
  },
  barraPesoNormal: {
    backgroundColor: "#10B981",
  },

  /* SOBREPESO */
  tarjetaSobrepeso: {
    backgroundColor: "#FFFBEB",
    borderColor: "#FCD34D",
  },
  valorSobrepeso: {
    color: "#F59E0B",
  },
  chipSobrepeso: {
    backgroundColor: "#F59E0B",
  },
  botonSobrepeso: {
    borderColor: "#F59E0B",
    backgroundColor: "#FFFBEB",
  },
  botonTextoSobrepeso: {
    color: "#F59E0B",
  },
  barraSobrepeso: {
    backgroundColor: "#F59E0B",
  },

  /* OBESIDAD */
  tarjetaObesidad: {
    backgroundColor: "#FEF2F2",
    borderColor: "#FCA5A5",
  },
  valorObesidad: {
    color: "#EF4444",
  },
  chipObesidad: {
    backgroundColor: "#EF4444",
  },
  botonObesidad: {
    borderColor: "#EF4444",
    backgroundColor: "#FEF2F2",
  },
  botonTextoObesidad: {
    color: "#EF4444",
  },
  barraObesidad: {
    backgroundColor: "#EF4444",
  },

  /* TEXTOS DE CHIP */
  chipTextoBlanco: {
    color: "#FFFFFF",
  },
  chipTextoVerde: {
    color: "#047857",
  },
});

export const historialStyles = StyleSheet.create({
  contenedor: {
    backgroundColor: COLORS.blanco,
    marginHorizontal: 16,
    borderRadius: 16,
    padding: 20,
    marginBottom: 40,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  encabezado: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 14,
  },
  seccionTitulo: {
    fontSize: 13,
    fontWeight: "700",
    color: COLORS.textoGris,
    letterSpacing: 1,
    textTransform: "uppercase",
  },
  botonLimpiar: {
    borderWidth: 1,
    borderColor: COLORS.borde,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  botonLimpiarTexto: {
    color: COLORS.textoOscuro,
    fontSize: 13,
    fontWeight: "600",
  },
  textoVacio: {
    textAlign: "center",
    color: COLORS.textoGris,
    fontSize: 14,
    paddingVertical: 28,
  },
  item: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.inputFondo,
    borderRadius: 12,
    padding: 14,
    marginBottom: 8,
  },
  itemBarra: {
    width: 5,
    height: 46,
    borderRadius: 6,
    marginRight: 12,
  },
  itemInfo: {
    flex: 1,
  },
  itemNombre: {
    fontSize: 15,
    fontWeight: "700",
    color: COLORS.textoOscuro,
  },
  itemDiagnostico: {
    fontSize: 12,
    fontWeight: "600",
    marginTop: 4,
  },
  itemIMC: {
    fontSize: 18,
    fontWeight: "800",
    color: COLORS.textoOscuro,
    marginRight: 12,
  },
  botonEliminar: {
    borderWidth: 1,
    borderColor: COLORS.borde,
    borderRadius: 8,
    paddingHorizontal: 9,
    paddingVertical: 5,
  },
  botonEliminarTexto: {
    color: COLORS.textoGris,
    fontSize: 14,
    fontWeight: "700",
  },
});
export const estadisticasStyles = StyleSheet.create({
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
  fila: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 8,
  },
  caja: {
    flex: 1,
    backgroundColor: COLORS.inputFondo,
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: "center",
  },
  valor: {
    fontSize: 20,
    fontWeight: "800",
    color: COLORS.textoOscuro,
  },
  etiqueta: {
    fontSize: 12,
    color: COLORS.textoGris,
    marginTop: 4,
  },
});
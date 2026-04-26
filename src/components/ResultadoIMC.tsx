import React from "react";
import { Text, TouchableOpacity, View } from "react-native";
import { resultadoStyles } from "../styles/appStyle";
import { Diagnostico, Registro } from "../types";

interface ResultadoIMCProps {
  registro: Registro | null;
  onAgregarHistorial: () => void;
}

export const ResultadoIMC = ({
  registro,
  onAgregarHistorial,
}: ResultadoIMCProps) => {
  if (registro === null) {
    return null;
  }

  const obtenerColorDiagnostico = (diagnostico: Diagnostico): string => {
    switch (diagnostico) {
      case "Bajo peso":
        return "#3B82F6";
      case "Peso normal":
        return "#10B981";
      case "Sobrepeso":
        return "#F59E0B";
      case "Obesidad":
        return "#EF4444";
      default:
        return "#6C63FF";
    }
  };

  const colorDiagnostico: string = obtenerColorDiagnostico(
    registro.diagnostico
  );

  return (
    <View style={resultadoStyles.tarjeta}>
      <Text style={resultadoStyles.nombre}>{registro.nombre}</Text>

      <Text style={[resultadoStyles.imc, { color: colorDiagnostico }]}>
        {registro.imc.toFixed(2)}
      </Text>

      <Text
        style={[
          resultadoStyles.diagnostico,
          { backgroundColor: colorDiagnostico },
        ]}
      >
        {registro.diagnostico}
      </Text>

      <TouchableOpacity
        style={resultadoStyles.botonHistorial}
        onPress={onAgregarHistorial}
      >
        <Text style={resultadoStyles.botonHistorialTexto}>
          + Agregar al historial
        </Text>
      </TouchableOpacity>
    </View>
  );
};
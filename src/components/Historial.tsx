import React from "react";
import { Text, TouchableOpacity, View } from "react-native";
import {historialStyles } from "../styles/appStyle";
import { Diagnostico, Registro } from "../types";

interface HistorialProps {
  registros: Registro[];
  onEliminarRegistro: (id: string) => void;
  onLimpiarHistorial: () => void;
}

export const Historial = ({
  registros,
  onEliminarRegistro,
  onLimpiarHistorial,
}: HistorialProps) => {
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

  return (
    <View style={historialStyles.contenedor}>
      <View style={historialStyles.encabezado}>
        <Text style={historialStyles.seccionTitulo}>Historial</Text>

        <TouchableOpacity
          style={historialStyles.botonLimpiar}
          onPress={onLimpiarHistorial}
        >
          <Text style={historialStyles.botonLimpiarTexto}>Limpiar todo</Text>
        </TouchableOpacity>
      </View>

      {registros.length === 0 ? (
        <Text style={historialStyles.textoVacio}>
          Agrega tu primer registro.
        </Text>
      ) : (
        registros.map((registro) => {
          const colorDiagnostico: string = obtenerColorDiagnostico(
            registro.diagnostico
          );

          return (
            <View key={registro.id} style={historialStyles.item}>
              <View
                style={[
                  historialStyles.itemBarra,
                  { backgroundColor: colorDiagnostico },
                ]}
              />

              <View style={historialStyles.itemInfo}>
                <Text style={historialStyles.itemNombre}>
                  {registro.nombre}
                </Text>

                <Text
                  style={[
                    historialStyles.itemDiagnostico,
                    { color: colorDiagnostico },
                  ]}
                >
                  {registro.diagnostico}
                </Text>
              </View>

              <Text style={historialStyles.itemIMC}>
                {registro.imc.toFixed(2)}
              </Text>

              <TouchableOpacity
                style={historialStyles.botonEliminar}
                onPress={() => onEliminarRegistro(registro.id)}
              >
                <Text style={historialStyles.botonEliminarTexto}>X</Text>
              </TouchableOpacity>
            </View>
          );
        })
      )}
    </View>
  );
};
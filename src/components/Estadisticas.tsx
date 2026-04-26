import React from "react";
import { Text, View } from "react-native";
import { estadisticasStyles } from "../styles/appStyle";
import { Registro } from "../types";

interface EstadisticasProps {
  registros: Registro[];
}

export const Estadisticas = ({ registros }: EstadisticasProps) => {
  const totalRegistros: number = registros.length;

  const sumaIMC: number = registros.reduce((suma, registro) => {
    return suma + registro.imc;
  }, 0);

  const promedioIMC: number =
    totalRegistros > 0 ? sumaIMC / totalRegistros : 0;

  const imcMaximo: number = registros.reduce((maximo, registro) => {
    return registro.imc > maximo ? registro.imc : maximo;
  }, 0);

  return (
    <View style={estadisticasStyles.tarjeta}>
      <Text style={estadisticasStyles.seccionTitulo}>Estadísticas</Text>

      <View style={estadisticasStyles.fila}>
        <View style={estadisticasStyles.caja}>
          <Text style={estadisticasStyles.valor}>{totalRegistros}</Text>
          <Text style={estadisticasStyles.etiqueta}>Registros</Text>
        </View>

        <View style={estadisticasStyles.caja}>
          <Text style={estadisticasStyles.valor}>
            {totalRegistros > 0 ? promedioIMC.toFixed(2) : "—"}
          </Text>
          <Text style={estadisticasStyles.etiqueta}>Promedio</Text>
        </View>

        <View style={estadisticasStyles.caja}>
          <Text style={estadisticasStyles.valor}>
            {totalRegistros > 0 ? imcMaximo.toFixed(2) : "—"}
          </Text>
          <Text style={estadisticasStyles.etiqueta}>Máximo</Text>
        </View>
      </View>
    </View>
  );
};
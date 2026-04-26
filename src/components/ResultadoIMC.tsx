import React from "react";
import { Text, TouchableOpacity, View } from "react-native";
import { resultadoStyles } from "../styles/appStyle";
import { Registro } from "../types";

interface ResultadoIMCProps {
  registro: Registro | null;
  onAgregarHistorial: () => void;
}

export const ResultadoIMC = ({
  registro,
  onAgregarHistorial,
}: ResultadoIMCProps) => {
  if (!registro) {
    return null;
  }

  const obtenerTemaDiagnostico = () => {
    switch (registro.diagnostico) {
      case "Bajo peso":
        return {
          tarjeta: resultadoStyles.tarjetaBajoPeso,
          valor: resultadoStyles.valorBajoPeso,
          chip: resultadoStyles.chipBajoPeso,
          chipTexto: resultadoStyles.chipTextoBlanco,
          boton: resultadoStyles.botonBajoPeso,
          botonTexto: resultadoStyles.botonTextoBajoPeso,
          barra: resultadoStyles.barraBajoPeso,
        };

      case "Peso normal":
        return {
          tarjeta: resultadoStyles.tarjetaPesoNormal,
          valor: resultadoStyles.valorPesoNormal,
          chip: resultadoStyles.chipPesoNormal,
          chipTexto: resultadoStyles.chipTextoVerde,
          boton: resultadoStyles.botonPesoNormal,
          botonTexto: resultadoStyles.botonTextoPesoNormal,
          barra: resultadoStyles.barraPesoNormal,
        };

      case "Sobrepeso":
        return {
          tarjeta: resultadoStyles.tarjetaSobrepeso,
          valor: resultadoStyles.valorSobrepeso,
          chip: resultadoStyles.chipSobrepeso,
          chipTexto: resultadoStyles.chipTextoBlanco,
          boton: resultadoStyles.botonSobrepeso,
          botonTexto: resultadoStyles.botonTextoSobrepeso,
          barra: resultadoStyles.barraSobrepeso,
        };

      case "Obesidad":
        return {
          tarjeta: resultadoStyles.tarjetaObesidad,
          valor: resultadoStyles.valorObesidad,
          chip: resultadoStyles.chipObesidad,
          chipTexto: resultadoStyles.chipTextoBlanco,
          boton: resultadoStyles.botonObesidad,
          botonTexto: resultadoStyles.botonTextoObesidad,
          barra: resultadoStyles.barraObesidad,
        };
    }
  };

  const tema = obtenerTemaDiagnostico();

  const porcentajeBarra: number = Math.min((registro.imc / 40) * 100, 100);
  const anchoBarra = `${porcentajeBarra}%` as `${number}%`;

  return (
    <View style={[resultadoStyles.tarjeta, tema.tarjeta]}>
      <Text style={resultadoStyles.nombre}>{registro.nombre}</Text>

      <Text style={[resultadoStyles.valorIMC, tema.valor]}>
        {registro.imc.toFixed(2)}
      </Text>

      <View style={[resultadoStyles.chip, tema.chip]}>
        <Text style={[resultadoStyles.chipTexto, tema.chipTexto]}>
          {registro.diagnostico}
        </Text>
      </View>

      <View style={resultadoStyles.barraBase}>
        <View
          style={[
            resultadoStyles.barraProgreso,
            tema.barra,
            { width: anchoBarra },
          ]}
        />
      </View>

      <TouchableOpacity
        style={[resultadoStyles.botonAgregar, tema.boton]}
        onPress={onAgregarHistorial}
      >
        <Text style={[resultadoStyles.botonAgregarTexto, tema.botonTexto]}>
          + Agregar al historial
        </Text>
      </TouchableOpacity>
    </View>
  );
};
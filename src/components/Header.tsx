import React from "react";
import { Text, View } from "react-native";
import { headerStyles } from "../styles/appStyle";

export const Header = () => {
  return (
    <View style={headerStyles.contenedor}>
      <Text style={headerStyles.titulo}>Calculadora de IMC</Text>
      <Text style={headerStyles.subtitulo}>
        Diagnóstico de salud y registro de pacientes
      </Text>
    </View>
  );
};
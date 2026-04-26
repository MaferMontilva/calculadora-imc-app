import React from "react";
import { Text, View } from "react-native";
import { headerStyles } from "../styles/appStyle";

interface HeaderProps {
  totalRegistros: number;
}

export const Header = ({ totalRegistros }: HeaderProps) => {
  const subtitulo =
    totalRegistros === 0
      ? "Sin registros aún"
      : `${totalRegistros} registro(s) guardado(s)`;

  return (
    <View style={headerStyles.contenedor}>
      <Text style={headerStyles.titulo}>Calculadora de IMC</Text>
      <Text style={headerStyles.subtitulo}>{subtitulo}</Text>
    </View>
  );
};
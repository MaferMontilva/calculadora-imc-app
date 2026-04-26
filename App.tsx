import React, { useState } from "react";
import { Alert, ScrollView, View } from "react-native";
import { Header } from "./src/components/Header";
import { Historial } from "./src/components/Historial";
import { ImcForm } from "./src/components/ImcForm";
import { ResultadoIMC } from "./src/components/ResultadoIMC";
import { globalStyles } from "./src/styles/appStyle";
import { Registro } from "./src/types";
import { Estadisticas } from "./src/components/Estadisticas";

const App = () => {
  const [registroCalculado, setRegistroCalculado] = useState<Registro | null>(
    null
  );

  const [registros, setRegistros] = useState<Registro[]>([]);

  const handleCalcularRegistro = (registro: Registro) => {
    setRegistroCalculado(registro);
    console.log("Registro calculado:", registro);
  };

  const handleAgregarHistorial = () => {
    if (registroCalculado === null) {
      Alert.alert(
        "Error",
        "Primero debe calcular el IMC antes de agregar al historial."
      );
      return;
    }

    setRegistros([registroCalculado, ...registros]);
    setRegistroCalculado(null);
  };

  const handleEliminarRegistro = (id: string) => {
    const nuevosRegistros = registros.filter((registro) => registro.id !== id);
    setRegistros(nuevosRegistros);
  };

  const handleLimpiarHistorial = () => {
    setRegistros([]);
  };

  return (
    <View style={globalStyles.pantalla}>
      <ScrollView keyboardShouldPersistTaps="handled">
        <Header totalRegistros={registros.length} />

        <ImcForm onCalcular={handleCalcularRegistro} />

        <ResultadoIMC
          registro={registroCalculado}
          onAgregarHistorial={handleAgregarHistorial}
        />
        <Estadisticas registros={registros} />

        <Historial
          registros={registros}
          onEliminarRegistro={handleEliminarRegistro}
          onLimpiarHistorial={handleLimpiarHistorial}
        />
      </ScrollView>
    </View>
  );
};

export default App;
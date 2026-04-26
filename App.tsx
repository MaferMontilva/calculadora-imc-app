
import React, { useState } from "react";
import { View } from "react-native";
import { Header } from "./src/components/Header";
import { ImcForm } from "./src/components/ImcForm";
import { globalStyles } from "./src/styles/appStyle";
import { Registro } from "./src/types";

const App = () => {
  const [registroCalculado, setRegistroCalculado] = useState<Registro | null>(
    null
  );

  const handleCalcularRegistro = (registro: Registro) => {
    setRegistroCalculado(registro);
    console.log("Registro calculado:", registro);
  };

  return (
    <View style={globalStyles.pantalla}>
      <Header />
      <ImcForm onCalcular={handleCalcularRegistro} />
    </View>
  );
};

export default App;
import React from "react";
import { View } from "react-native";
import { Header } from "./src/components/Header";
import { globalStyles } from "./src/styles/appStyle";

const App = () => {
  return (
    <View style={globalStyles.pantalla}>
      <Header />
    </View>
  );
};

export default App;
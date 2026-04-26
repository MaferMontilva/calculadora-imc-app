import React, { useState } from "react";
import { Alert, Text, TextInput, TouchableOpacity, View } from "react-native";
import { formStyles } from "../styles/appStyle";
import { Diagnostico, Registro } from "../types";

interface ImcFormProps {
  onCalcular: (registro: Registro) => void;
}

export const ImcForm = ({ onCalcular }: ImcFormProps) => {
  const [nombre, setNombre] = useState<string>("");
  const [peso, setPeso] = useState<string>("");
  const [altura, setAltura] = useState<string>("");

  const calcularIMC = (pesoPaciente: number, alturaPaciente: number): number => {
    return pesoPaciente / (alturaPaciente * alturaPaciente);
  };

  const obtenerDiagnostico = (imc: number): Diagnostico => {
    if (imc < 18.5) {
      return "Bajo peso";
    }

    if (imc >= 18.5 && imc <= 24.9) {
      return "Peso normal";
    }

    if (imc >= 25 && imc <= 29.9) {
      return "Sobrepeso";
    }

    return "Obesidad";
  };

  const handleCalcular = () => {
    if (!nombre.trim() || !peso.trim() || !altura.trim()) {
      Alert.alert("Error", "Todos los campos son obligatorios.");
      return;
    }

    const pesoNumero: number = Number(peso);
    const alturaNumero: number = Number(altura);

    if (isNaN(pesoNumero) || isNaN(alturaNumero)) {
      Alert.alert("Error", "El peso y la altura deben ser valores numéricos.");
      return;
    }

    if (pesoNumero <= 0 || pesoNumero >= 500) {
      Alert.alert("Error", "El peso debe ser mayor a 0 y menor a 500 kg.");
      return;
    }

    if (alturaNumero <= 0 || alturaNumero >= 3) {
      Alert.alert("Error", "La altura debe ser mayor a 0 y menor a 3 metros.");
      return;
    }

    const imcCalculado: number = calcularIMC(pesoNumero, alturaNumero);
    const diagnosticoCalculado: Diagnostico = obtenerDiagnostico(imcCalculado);

    const nuevoRegistro: Registro = {
      id: Date.now().toString(),
      nombre: nombre.trim(),
      peso: pesoNumero,
      altura: alturaNumero,
      imc: imcCalculado,
      diagnostico: diagnosticoCalculado,
    };

    onCalcular(nuevoRegistro);
  };

  return (
    <View style={formStyles.tarjeta}>
      <Text style={formStyles.seccionTitulo}>Datos del paciente</Text>

      <Text style={formStyles.etiqueta}>Nombre</Text>
      <TextInput
        style={formStyles.input}
        placeholder="Ej: Ana Torres"
        value={nombre}
        onChangeText={setNombre}
      />

      <Text style={formStyles.etiqueta}>Peso (kg)</Text>
      <TextInput
        style={formStyles.input}
        placeholder="Ej: 70.5"
        keyboardType="numeric"
        value={peso}
        onChangeText={setPeso}
      />

      <Text style={formStyles.etiqueta}>Altura (m)</Text>
      <TextInput
        style={formStyles.input}
        placeholder="Ej: 1.70"
        keyboardType="numeric"
        value={altura}
        onChangeText={setAltura}
      />

      <TouchableOpacity
        style={formStyles.botonCalcular}
        onPress={handleCalcular}
      >
        <Text style={formStyles.botonCalcularTexto}>Calcular IMC</Text>
      </TouchableOpacity>
    </View>
  );
};
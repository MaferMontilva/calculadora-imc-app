import React, { useState } from "react";
import {
  Alert,
  Platform,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { formStyles } from "../styles/appStyle";
import { Diagnostico, Registro } from "../types";

interface ImcFormProps {
  onCalcular: (registro: Registro) => void;
}

export const ImcForm = ({ onCalcular }: ImcFormProps) => {
  const [nombre, setNombre] = useState<string>("");
  const [peso, setPeso] = useState<string>("");
  const [altura, setAltura] = useState<string>("");

  const mostrarAlerta = (titulo: string, mensaje: string) => {
    if (Platform.OS === "web" && typeof window !== "undefined") {
      window.alert(`${titulo}: ${mensaje}`);
      return;
    }

    Alert.alert(titulo, mensaje);
  };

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

  const validarNombre = (valor: string): string => {
    const soloLetrasYEspacios: string = valor.replace(
      /[^A-Za-zÁÉÍÓÚáéíóúÑñÜü\s]/g,
      ""
    );

    const espaciosControlados: string = soloLetrasYEspacios.replace(
      /\s+/g,
      " "
    );

    const empiezaSinEspacio: string = espaciosControlados.trimStart();

    const terminaConEspacio: boolean = empiezaSinEspacio.endsWith(" ");

    const palabras: string[] = empiezaSinEspacio.trim().split(" ");

    if (empiezaSinEspacio.trim() === "") {
      return "";
    }

    if (palabras.length > 4) {
      return palabras.slice(0, 4).join(" ");
    }

    if (terminaConEspacio && palabras.length < 4) {
      return `${palabras.join(" ")} `;
    }

    return palabras.join(" ");
  };

  const validarNumeroDecimal = (valor: string): string => {
    const valorConPunto: string = valor.replace(",", ".");
    const soloNumerosYPunto: string = valorConPunto.replace(/[^0-9.]/g, "");
    const partes: string[] = soloNumerosYPunto.split(".");

    if (partes.length > 2) {
      return `${partes[0]}.${partes.slice(1).join("").slice(0, 2)}`;
    }

    if (partes.length === 2) {
      return `${partes[0]}.${partes[1].slice(0, 2)}`;
    }

    return soloNumerosYPunto;
  };

  const handleNombreChange = (value: string) => {
    const nombreLimpio: string = validarNombre(value);
    setNombre(nombreLimpio);
  };

  const handlePesoChange = (value: string) => {
    const pesoLimpio: string = validarNumeroDecimal(value);
    setPeso(pesoLimpio);
  };

  const handleAlturaChange = (value: string) => {
    const alturaLimpia: string = validarNumeroDecimal(value);
    setAltura(alturaLimpia);
  };

  const handleCalcular = () => {
    const nombreFinal: string = nombre.trim();

    if (!nombreFinal || !peso.trim() || !altura.trim()) {
      mostrarAlerta("Error", "Todos los campos son obligatorios.");
      return;
    }

    const pesoNumero: number = Number(peso);
    const alturaNumero: number = Number(altura);

    if (isNaN(pesoNumero) || isNaN(alturaNumero)) {
      mostrarAlerta("Error", "El peso y la altura deben ser valores numéricos.");
      return;
    }

    if (pesoNumero <= 0 || pesoNumero >= 500) {
      mostrarAlerta("Error", "El peso debe ser mayor a 0 y menor a 500 kg.");
      return;
    }

    if (alturaNumero <= 0 || alturaNumero >= 3) {
      mostrarAlerta("Error", "La altura debe ser mayor a 0 y menor a 3 metros.");
      return;
    }

    const imcCalculado: number = calcularIMC(pesoNumero, alturaNumero);
    const diagnosticoCalculado: Diagnostico = obtenerDiagnostico(imcCalculado);

    const nuevoRegistro: Registro = {
      id: Date.now().toString(),
      nombre: nombreFinal,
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
        placeholder="Ej: Ana María Torres López"
        value={nombre}
        onChangeText={handleNombreChange}
      />

      <Text style={formStyles.etiqueta}>Peso (kg)</Text>
      <TextInput
        style={formStyles.input}
        placeholder="Ej: 70.50"
        keyboardType="decimal-pad"
        value={peso}
        onChangeText={handlePesoChange}
      />

      <Text style={formStyles.etiqueta}>Altura (m)</Text>
      <TextInput
        style={formStyles.input}
        placeholder="Ej: 1.60"
        keyboardType="decimal-pad"
        value={altura}
        onChangeText={handleAlturaChange}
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
// Union type: define los 4 diagnósticos posibles del IMC
export type Diagnostico = "Bajo peso" | "Peso normal" | "Sobrepeso" | "Obesidad";

// Interface: define la estructura de cada registro guardado en el historial
export interface Registro {
  id: string;
  nombre: string;
  peso: number;
  altura: number;
  imc: number;
  diagnostico: Diagnostico;
}

// Arreglo de apoyo para relacionar cada diagnóstico con un color
export const DIAGNOSTICOS: {
  value: Diagnostico;
  color: string;
}[] = [
  { value: "Bajo peso", color: "#3B82F6" },
  { value: "Peso normal", color: "#10B981" },
  { value: "Sobrepeso", color: "#F59E0B" },
  { value: "Obesidad", color: "#EF4444" },
];
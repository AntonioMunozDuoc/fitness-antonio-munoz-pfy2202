// Datos del backend mock. Cada entrenamiento trae sus ejercicios; el REST solo entrega el resumen.
const ej = (id, nombre, series, repeticiones, calorias) => ({ id, nombre, series, repeticiones, calorias });

export const entrenamientos = [
  { id: "1", titulo: "Cardio matutino", duracion: 30, categoria: "cardio", nivel: "Principiante",
    descripcion: "Rutina suave para activar el cuerpo al comenzar el día.",
    ejercicios: [ej("1-1", "Trote suave", 3, 1, 150), ej("1-2", "Saltos de tijera", 3, 30, 60), ej("1-3", "Rodillas al pecho", 3, 20, 45)] },
  { id: "2", titulo: "Fuerza tren superior", duracion: 45, categoria: "fuerza", nivel: "Intermedio",
    descripcion: "Pecho, espalda y brazos con pesas y peso corporal.",
    ejercicios: [ej("2-1", "Flexiones de brazos", 4, 12, 60), ej("2-2", "Remo con mancuerna", 4, 10, 80), ej("2-3", "Press de hombros", 3, 10, 70), ej("2-4", "Fondos en banco", 3, 12, 55)] },
  { id: "3", titulo: "Yoga para despertar", duracion: 25, categoria: "flexibilidad", nivel: "Principiante",
    descripcion: "Secuencia de posturas para ganar movilidad y calma.",
    ejercicios: [ej("3-1", "Saludo al sol", 3, 5, 40), ej("3-2", "Perro boca abajo", 3, 8, 25), ej("3-3", "Postura del guerrero", 2, 6, 30)] },
  { id: "4", titulo: "HIIT quema grasa", duracion: 20, categoria: "hiit", nivel: "Avanzado",
    descripcion: "Intervalos cortos de máxima intensidad con pausas breves.",
    ejercicios: [ej("4-1", "Burpees", 5, 10, 120), ej("4-2", "Sprint en el lugar", 5, 40, 100), ej("4-3", "Escaladores", 4, 30, 90)] },
  { id: "5", titulo: "Fuerza tren inferior", duracion: 50, categoria: "fuerza", nivel: "Intermedio",
    descripcion: "Piernas y glúteos con carga progresiva.",
    ejercicios: [ej("5-1", "Sentadillas", 4, 12, 110), ej("5-2", "Zancadas", 3, 10, 90), ej("5-3", "Peso muerto rumano", 4, 8, 100)] },
  { id: "6", titulo: "Bicicleta y ritmo", duracion: 40, categoria: "cardio", nivel: "Intermedio",
    descripcion: "Pedaleo continuo con cambios de cadencia.",
    ejercicios: [ej("6-1", "Pedaleo constante", 1, 1, 220), ej("6-2", "Pedaleo en subida", 4, 1, 160)] },
  { id: "7", titulo: "Movilidad y estiramientos", duracion: 15, categoria: "flexibilidad", nivel: "Principiante",
    descripcion: "Cierre ideal después de entrenar para recuperar.",
    ejercicios: [ej("7-1", "Estiramiento de cadera", 2, 6, 15), ej("7-2", "Rotación de columna", 2, 8, 15)] },
  { id: "8", titulo: "Core y abdomen", duracion: 20, categoria: "fuerza", nivel: "Intermedio",
    descripcion: "Trabajo de zona media para estabilizar el cuerpo.",
    ejercicios: [ej("8-1", "Plancha", 3, 1, 40), ej("8-2", "Abdominales bicicleta", 3, 20, 50), ej("8-3", "Elevación de piernas", 3, 12, 45)] },
];

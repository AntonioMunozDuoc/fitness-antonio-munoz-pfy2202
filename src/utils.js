const CATEGORIAS = { cardio: "Cardio", fuerza: "Fuerza", flexibilidad: "Flexibilidad", hiit: "HIIT" };

export const nombreCategoria = (categoria) => CATEGORIAS[categoria] ?? categoria;

// 45 -> "45 min"; 75 -> "1 h 15 min"; 120 -> "2 h".
export const formatoDuracion = (minutos) => {
  if (minutos < 60) return `${minutos} min`;
  const resto = minutos % 60;
  return `${Math.floor(minutos / 60)} h${resto ? ` ${resto} min` : ""}`;
};

export const formatoCalorias = (calorias) => `${calorias} kcal`;

export const totalCalorias = (ejercicios) => ejercicios.reduce((suma, ejercicio) => suma + ejercicio.calorias, 0);

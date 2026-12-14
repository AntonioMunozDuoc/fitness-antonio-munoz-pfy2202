import { gql } from "@apollo/client";

// Una consulta trae el entrenamiento con sus ejercicios, repeticiones y calorías.
export const DETALLE_ENTRENAMIENTO = gql`
  query DetalleEntrenamiento($id: ID!) {
    entrenamiento(id: $id) {
      id
      titulo
      duracion
      categoria
      nivel
      descripcion
      ejercicios {
        id
        nombre
        series
        repeticiones
        calorias
      }
    }
  }
`;

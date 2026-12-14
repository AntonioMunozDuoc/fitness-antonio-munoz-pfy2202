// Pruebas E2E: simulan lo que haría una persona en la app (MSW responde en el navegador).
describe("Fitness - seguimiento de entrenamientos", () => {
  beforeEach(() => {
    cy.visit("/");
  });

  it("1. Inicio: muestra la presentación y navega al listado", () => {
    cy.contains("h1", "Registra y sigue tus entrenamientos").should("be.visible");
    cy.get("nav").contains("Mi plan").should("be.visible");

    cy.contains("a", "Ver entrenamientos").click();
    cy.location("hash").should("eq", "#/entrenamientos");
    cy.contains("h1", "Entrenamientos").should("be.visible");
  });

  it("2. Listado (REST): carga los 8 entrenamientos y filtra por nombre y categoría", () => {
    cy.contains("a", "Ver entrenamientos").click();
    cy.get("[data-testid=tarjeta-entrenamiento]").should("have.length", 8);

    cy.get("input[type=search]").type("yoga");
    cy.get("[data-testid=tarjeta-entrenamiento]").should("have.length", 1).and("contain", "Yoga para despertar");

    cy.get("input[type=search]").clear();
    cy.get("select").select("Fuerza");
    cy.get("[data-testid=tarjeta-entrenamiento]").should("have.length", 3);
  });

  it("3. Detalle (GraphQL): muestra los ejercicios, repeticiones y calorías del entrenamiento", () => {
    cy.contains("a", "Ver entrenamientos").click();
    cy.contains("[data-testid=tarjeta-entrenamiento]", "Cardio matutino").contains("a", "Ver detalle").click();

    cy.contains("h1", "Cardio matutino").should("be.visible");
    cy.get("tbody tr").should("have.length", 3);
    cy.contains("td", "Saltos de tijera").should("be.visible");
    cy.contains("Calorías estimadas: 255 kcal").should("be.visible");
  });

  it("4. Plan: agrega un entrenamiento, lo marca como completado y lo quita", () => {
    cy.visit("/#/entrenamientos/4");
    cy.contains("h1", "HIIT quema grasa").should("be.visible");
    cy.contains("button", "Agregar a mi plan").click();
    cy.contains("button", "En tu plan ✓").should("be.disabled");
    cy.get("[data-testid=contador-plan]").should("have.text", "1");

    cy.get("nav").contains("Mi plan").click();
    cy.contains("Completados: 0 de 1").should("be.visible");
    cy.contains("button", "Marcar completado").click();
    cy.contains("Completados: 1 de 1").should("be.visible");
    cy.contains("Minutos entrenados: 20 min").should("be.visible");
    cy.contains("Calorías quemadas: 310 kcal").should("be.visible");

    cy.contains("button", "Quitar").click();
    cy.contains("Tu plan está vacío").should("be.visible");
  });

  it("5. Errores: un entrenamiento inexistente y una ruta inexistente avisan al usuario", () => {
    cy.visit("/#/entrenamientos/999");
    cy.get("[role=alert]").should("contain", "Entrenamiento no encontrado");

    cy.visit("/#/ruta-que-no-existe");
    cy.contains("h1", "404").should("be.visible");
    cy.contains("a", "Volver al inicio").click();
    cy.contains("h1", "Registra y sigue tus entrenamientos").should("be.visible");
  });
});

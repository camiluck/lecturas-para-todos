describe('Inicio: resumen de la colección (REST /api/stats)', () => {
  it('muestra las estadísticas de la biblioteca', () => {
    cy.visit('/');
    cy.contains('Resumen de la colección');
    cy.contains('Títulos en la colección').next().should('have.text', '36');
    cy.contains('Usuarios registrados').next().should('have.text', '10');
    cy.contains('Copias prestadas').should('be.visible');
    cy.contains('Copias disponibles').should('be.visible');
  });
});

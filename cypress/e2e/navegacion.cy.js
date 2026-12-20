describe('Navegación general', () => {
  it('entra directo al inicio, sin login', () => {
    cy.visit('/');
    cy.contains('h1', 'Bienvenido a Lecturas para Todos').should('be.visible');
    cy.get('input[type="password"]').should('not.exist');
  });

  it('navega por el menú principal', () => {
    cy.visit('/');
    cy.get('nav[aria-label="Navegación principal"]').within(() => {
      cy.contains('a', 'Usuarios y préstamos').click();
    });
    cy.location('pathname').should('eq', '/usuarios');
    cy.contains('h1', 'Usuarios y libros prestados');

    cy.get('nav[aria-label="Navegación principal"]').contains('a', 'Libros por género').click();
    cy.location('pathname').should('eq', '/libros');
    cy.contains('h1', 'Libros por género');

    cy.get('nav[aria-label="Navegación principal"]').contains('a', 'Inicio').click();
    cy.location('pathname').should('eq', '/');
  });

  it('los botones del inicio llevan a cada sección', () => {
    cy.visit('/');
    cy.contains('a', 'Explorar libros por género').click();
    cy.location('pathname').should('eq', '/libros');
    cy.go('back');
    cy.contains('a', 'Ver usuarios y préstamos').click();
    cy.location('pathname').should('eq', '/usuarios');
  });

  it('muestra 404 en una ruta que no existe y permite volver', () => {
    cy.visit('/ruta-inexistente');
    cy.contains('Página no encontrada');
    cy.contains('a', 'Volver al inicio').click();
    cy.location('pathname').should('eq', '/');
  });
});

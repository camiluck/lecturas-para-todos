describe('Usuarios y libros prestados (REST /api/users)', () => {
  beforeEach(() => cy.visit('/usuarios'));

  it('lista los usuarios con los libros que han pedido', () => {
    cy.get('[data-cy="user-card"]').should('have.length', 10);
    cy.get('[data-cy="user-card"]')
      .first()
      .within(() => {
        cy.contains('Camila Rojas');
        ['Título', 'Autor', 'ISBN', 'Préstamo', 'Devolución', 'Estado'].forEach((col) => cy.contains('th', col));
        cy.contains('td', 'La casa de los espíritus');
        cy.contains('td', 'Isabel Allende');
        cy.contains('td', '978-956-000001-9');
        cy.contains('td', '01-12-2026');
        cy.contains('td', '15-12-2026');
      });
  });

  it('muestra el estado vacío de un usuario sin préstamos', () => {
    cy.contains('[data-cy="user-card"]', 'Vicente Fuentes').contains('no tiene préstamos');
  });

  it('busca por nombre de usuario', () => {
    cy.get('input[type="search"]').type('Isidora');
    cy.get('[data-cy="user-card"]').should('have.length', 1).and('contain', 'Isidora Morales');
  });

  it('busca por título de libro', () => {
    cy.get('input[type="search"]').type('Rayuela');
    cy.get('[data-cy="user-card"]').should('have.length', 2);
  });

  it('muestra un mensaje cuando no hay coincidencias', () => {
    cy.get('input[type="search"]').type('xyz');
    cy.contains('No hay usuarios que coincidan');
  });

  it('abre el detalle de un usuario y vuelve al listado', () => {
    cy.contains('[data-cy="user-card"]', 'Matías González').contains('Ver detalle').click();
    cy.location('pathname').should('eq', '/usuarios/2');
    cy.contains('h1', 'Matías González');
    cy.contains('Historial de préstamos');
    cy.contains('td', 'El Hobbit');
    cy.contains('a', 'Volver a usuarios').click();
    cy.location('pathname').should('eq', '/usuarios');
  });

  it('muestra un error si el usuario no existe', () => {
    cy.visit('/usuarios/999');
    cy.get('[role="alert"]').should('contain', 'Usuario no encontrado');
  });
});

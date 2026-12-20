describe('Libros por género (GraphQL BooksByGenre)', () => {
  beforeEach(() => cy.visit('/libros'));

  it('muestra los géneros disponibles', () => {
    cy.get('[aria-label="Filtrar por género"] button').should('have.length', 6);
    cy.contains('button', 'Novela').should('have.attr', 'aria-pressed', 'true');
  });

  it('muestra como máximo 10 libros por género', () => {
    cy.get('[data-cy="books-count"]').should('have.text', 'Mostrando 10 de 12 libros de Novela');
    cy.get('[data-cy="book-card"]').should('have.length', 10);
  });

  it('cada libro muestra detalles, copias y quién lo tiene', () => {
    cy.contains('[data-cy="book-card"]', 'Cien años de soledad').within(() => {
      cy.contains('Gabriel García Márquez');
      cy.contains('ISBN 978-956-000002-6');
      cy.contains('Prestadas: 3');
      cy.contains('Disponibles: 2');
      cy.contains('a', 'Matías González');
      cy.contains('a', 'Valentina Muñoz');
      cy.contains('a', 'Isidora Morales');
    });
  });

  it('filtra por otro género y actualiza la URL', () => {
    cy.contains('button', 'Poesía').click();
    cy.location('search').should('eq', '?genero=poesia');
    cy.get('[data-cy="books-count"]').should('have.text', 'Mostrando 4 de 4 libros de Poesía');
    cy.contains('[data-cy="book-card"]', 'Altazor').contains('Antonia Martínez');
  });

  it('recorre todos los géneros', () => {
    const esperado = {
      'Ciencia ficción': 6,
      Fantasía: 5,
      Misterio: 5,
      Historia: 4,
    };
    Object.entries(esperado).forEach(([genero, total]) => {
      cy.contains('button', genero).click();
      cy.get('[data-cy="book-card"]').should('have.length', total);
    });
  });

  it('desde un libro se llega al detalle del usuario que lo tiene', () => {
    cy.contains('[data-cy="book-card"]', 'Pedro Páramo').contains('a', 'Benjamín Soto').click();
    cy.location('pathname').should('eq', '/usuarios/4');
    cy.contains('h1', 'Benjamín Soto');
  });

  it('abre directamente un género desde la URL', () => {
    cy.visit('/libros?genero=fantasia');
    cy.get('[data-cy="books-count"]').should('contain', 'Fantasía');
  });

  it('muestra error con un género inexistente', () => {
    cy.visit('/libros?genero=cocina');
    cy.get('[role="alert"]').should('contain', 'no existe');
  });
});

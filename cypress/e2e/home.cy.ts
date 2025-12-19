describe('Healtheat Home Page', () => {
  it('should visit the home page and check the navbar', () => {
    cy.visit('/');

    cy.get('.navbar-brand').should('exist');

    cy.get('.fa-shopping-basket').should('exist');
  });

  it('should navigate to login page when clicking Login', () => {
    cy.visit('/');

    cy.contains('Увійти').click();

    cy.url().should('include', '/login');
    
    cy.contains('Увійти через Google').should('be.visible');
  });
});
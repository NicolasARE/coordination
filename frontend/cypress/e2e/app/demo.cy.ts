describe('Demo Page', () => {
    it('should visit the home page', () => {
        // Visit the baseUrl defined in cypress.config.ts
        cy.visit('/');

        // Basic assertion to check if the page loaded
        cy.get('body').should('be.visible');
    });
});

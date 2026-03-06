describe('Home Page', () => {
    it('should load successfully', () => {
        // Visit the baseUrl
        cy.visit('http://localhost:4200');

        // Basic assertion
        cy.get('body').should('be.visible');
    });
});

describe('Login Page', () => {
    beforeEach(() => {
        // Visit the login page before each test
        cy.visit('/login');
    });

    it('should display the login form properly', () => {
        cy.get('h1').contains('Connexion');
        cy.get('input#username').should('be.visible');
        cy.get('input#password').should('be.visible');
        cy.get('button.btn-login').should('be.visible').and('not.be.disabled');
    });

    it('should show validation errors when submitting an empty form', () => {
        // Submit the form without filling any data
        cy.get('button.btn-login').click();

        // Check that the global error message appeared because fields were not touched
        cy.get('.error-message').should('contain', 'Veuillez remplir tous les champs correctement.');
    });

    it('should simulate a successful login', () => {
        // Intercept the backend auth request and provide a fake valid response
        cy.intercept('POST', 'http://localhost:9000/auth/login', {
            statusCode: 200,
            body: {
                token: 'fake-jwt-token-for-testing',
                username: 'testuser',
                role: 'USER'
            }
        }).as('loginRequest');

        // Fill the form
        cy.get('input#username').type('testuser');
        cy.get('input#password').type('password123');

        // Submit the form
        cy.get('button.btn-login').click();

        // Wait for the mocked request
        cy.wait('@loginRequest');

        // Assert that we have been redirected to the home page (which contains the NoteListComponent)
        cy.url().should('not.include', '/login');
    });
});

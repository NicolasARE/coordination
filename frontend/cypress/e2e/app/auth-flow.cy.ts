import { USER_TOKEN, ADMIN_TOKEN } from '../../support/tokens';

describe('Auth Flow', () => {

    it('should display the Login button when not authenticated', () => {
        cy.clearLocalStorage();
        cy.visit('/');

        cy.get('header.header').within(() => {
            cy.get('a.btn-login').should('be.visible').and('contain', 'Connexion');
            cy.get('button.btn-logout').should('not.exist');
            cy.get('.username').should('not.exist');
        });
    });

    it('should display the Logout button and username when authenticated', () => {
        cy.intercept('POST', '**/auth/login', {
            statusCode: 200,
            body: { token: USER_TOKEN, username: 'testuser', role: 'USER' }
        }).as('loginRequest');

        cy.intercept('GET', '**/notes', { statusCode: 200, body: [] }).as('getNotes');

        cy.visit('/login');
        cy.get('input#username').type('testuser');
        cy.get('input#password').type('password123');
        cy.get('button.btn-login').click();
        cy.wait('@loginRequest');
        cy.wait('@getNotes');

        cy.url().should('not.include', '/login');

        cy.get('header.header').within(() => {
            cy.get('.username').should('be.visible').and('contain', 'testuser');
            cy.get('button.btn-logout').should('be.visible').and('contain', 'Déconnexion');
            cy.get('a.btn-login').should('not.exist');
        });

        cy.get('button.btn-logout').click();

        cy.url().should('include', '/login');
        cy.get('header.header').within(() => {
            cy.get('a.btn-login').should('be.visible');
            cy.get('button.btn-logout').should('not.exist');
        });
    });

});

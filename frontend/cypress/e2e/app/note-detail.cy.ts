import { USER_TOKEN, ADMIN_TOKEN } from '../../support/tokens';

describe('Note Detail Page', () => {
    const mockNote = { id: 1, title: 'Sample Note', content: 'Detailed content inside this note.', author: 'testuser' };

    it('should display note specifics without delete option for a regular user', () => {
        cy.intercept('POST', '**/auth/login', {
            statusCode: 200,
            body: { token: USER_TOKEN, username: 'testuser', role: 'USER' }
        }).as('loginUser');

        cy.intercept('GET', '**/notes/1', {
            statusCode: 200,
            body: mockNote
        }).as('getNoteDetail');

        cy.visit('/login');
        cy.get('input#username').type('testuser');
        cy.get('input#password').type('password');
        cy.get('button.btn-login').click();
        cy.wait('@loginUser');

        cy.visit('/note/1');
        cy.wait('@getNoteDetail');

        cy.get('h1').should('contain', 'Sample Note');
        cy.get('.note-content p').should('contain', 'Detailed content inside this note.');
        cy.get('.note-id').should('contain', 'ID: 1');
        cy.get('.btn-delete').should('not.exist');
    });

    it('should show delete button for ADMIN, navigate back, and delete', () => {
        const adminNote = { id: 2, title: 'Admin Edit Note', content: 'Secret Content', author: 'admin' };

        cy.intercept('POST', '**/auth/login', {
            statusCode: 200,
            body: { token: ADMIN_TOKEN, username: 'admin', role: 'ADMIN' }
        }).as('loginAdmin');

        cy.intercept('GET', '**/notes/2', {
            statusCode: 200,
            body: adminNote
        }).as('getNoteDetail');

        cy.intercept('DELETE', '**/notes/2', { statusCode: 204 }).as('deleteNote');

        // Intercept the note list fetch that happens after redirect to /
        cy.intercept('GET', '**/notes', { statusCode: 200, body: [] }).as('getNotesList');

        cy.visit('/login');
        cy.get('input#username').type('admin');
        cy.get('input#password').type('adminpass');
        cy.get('button.btn-login').click();
        cy.wait('@loginAdmin');

        cy.visit('/note/2');
        cy.wait('@getNoteDetail');

        // Assert admin sees delete button
        cy.get('.btn-delete').should('be.visible').and('contain', 'Supprimer');

        // Test Back navigation
        cy.get('.btn-back').click();
        cy.wait('@getNotesList');
        cy.url().should('eq', Cypress.config().baseUrl + '/');

        // Go back to detail page and delete
        cy.visit('/note/2');
        cy.wait('@getNoteDetail');

        cy.on('window:confirm', () => true);
        cy.get('.btn-delete').click({ force: true });

        cy.wait('@deleteNote');
        cy.wait('@getNotesList');
        cy.url().should('eq', Cypress.config().baseUrl + '/');
    });
});

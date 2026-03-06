import { USER_TOKEN, ADMIN_TOKEN } from '../../support/tokens';

describe('Note List Page', () => {
    const mockNotes = [
        { id: 1, title: 'Test Note 1', content: 'Content for Note 1', author: 'user' },
        { id: 2, title: 'Admins Note', content: 'Secret Admin Content', author: 'admin' }
    ];

    it('should display the notes as a regular user', () => {
        cy.intercept('POST', '**/auth/login', {
            statusCode: 200,
            body: { token: USER_TOKEN, username: 'testuser', role: 'USER' }
        }).as('loginUser');

        cy.intercept('GET', '**/notes', {
            statusCode: 200,
            body: mockNotes
        }).as('getNotes');

        cy.visit('/login');
        cy.get('input#username').type('testuser');
        cy.get('input#password').type('password');
        cy.get('button.btn-login').click();
        cy.wait('@loginUser');
        cy.wait('@getNotes');

        cy.get('.note-list').should('be.visible');
        cy.get('.note-container').should('have.length', 2);
        cy.get('.delete-btn').should('not.exist');
    });

    it('should display and allow deleting notes as an admin', () => {
        cy.intercept('POST', '**/auth/login', {
            statusCode: 200,
            body: { token: ADMIN_TOKEN, username: 'admin', role: 'ADMIN' }
        }).as('loginAdmin');

        cy.intercept('GET', '**/notes', {
            statusCode: 200,
            body: mockNotes
        }).as('getNotes');

        cy.intercept('DELETE', '**/notes/1', { statusCode: 204 }).as('deleteNote1');

        cy.visit('/login');
        cy.get('input#username').type('admin');
        cy.get('input#password').type('admin_pass');
        cy.get('button.btn-login').click();
        cy.wait('@loginAdmin');
        cy.wait('@getNotes');

        cy.get('.delete-btn').should('have.length', 2);

        // Allow the confirm dialog
        cy.on('window:confirm', () => true);

        // Override next GET /notes to return one less note
        cy.intercept('GET', '**/notes', {
            statusCode: 200,
            body: [{ id: 2, title: 'Admins Note', content: 'Secret Admin Content', author: 'admin' }]
        }).as('getNotesAfterDelete');

        cy.get('.note-container').first().find('.delete-btn').click({ force: true });

        cy.wait('@deleteNote1');
        cy.wait('@getNotesAfterDelete');
        cy.get('.note-container').should('have.length', 1);
    });
});

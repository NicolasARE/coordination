/**
 * Valid fake JWT tokens for Cypress E2E tests.
 * AuthService.loadUserFromToken() decodes the payload via atob(),
 * so the token MUST be a properly base64url-encoded JWT or the service
 * will throw, call logout(), and redirect to /login.
 *
 * These tokens have "fakesignature" as the signature so they will
 * NOT pass backend verification, but they decode fine on the client.
 */

// Payload: { sub: 'testuser', role: 'USER', roles: [{ authority: 'USER' }] }
export const USER_TOKEN =
    'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9' +
    '.eyJzdWIiOiJ0ZXN0dXNlciIsInJvbGUiOiJVU0VSIiwicm9sZXMiOlt7ImF1dGhvcml0eSI6IlVTRVIifV19' +
    '.fakesignature';

// Payload: { sub: 'admin', role: 'ADMIN', roles: [{ authority: 'ADMIN' }] }
export const ADMIN_TOKEN =
    'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9' +
    '.eyJzdWIiOiJhZG1pbiIsInJvbGUiOiJBRE1JTiIsInJvbGVzIjpbeyJhdXRob3JpdHkiOiJBRE1JTiJ9XX0' +
    '.fakesignature';

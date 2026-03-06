import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { Router } from '@angular/router';
import { LoginRequest } from '../models/auth'; // Keep LoginRequest, remove User and AuthResponse

export interface User {
    username: string;
    role?: string;
}

export interface AuthResponse {
    token: string;
    username: string;
    role: string;
}

@Injectable({
    providedIn: 'root'
})
export class AuthService {
    private apiUrl = 'http://localhost:9000/auth';
    private TOKEN_KEY = 'auth_token';
    currentUser = signal<User | null>(null);

    constructor(
        private http: HttpClient,
        private router: Router
    ) {
        this.loadUserFromToken();
    }

    login(credentials: LoginRequest): Observable<AuthResponse> {
        return this.http.post<AuthResponse>(`${this.apiUrl}/login`, credentials).pipe(
            tap(response => {
                if (response.token) {
                    localStorage.setItem(this.TOKEN_KEY, response.token);
                    this.currentUser.set({
                        username: response.username,
                        role: response.role
                    });
                }
            }),
            catchError(error => {
                console.error('Login failed:', error);
                throw error;
            })
        );
    }

    getToken(): string | null {
        return localStorage.getItem(this.TOKEN_KEY);
    }

    logout(): void {
        localStorage.removeItem(this.TOKEN_KEY);
        this.currentUser.set(null);
        this.router.navigate(['/login']);
    }

    isLoggedIn(): boolean {
        return !!this.getToken();
    }

    isAuthenticated(): boolean {
        return this.isLoggedIn();
    }

    isAdmin(): boolean {
        const user = this.currentUser();
        return user?.role === 'ROLE_ADMIN' || user?.role === 'ADMIN';
    }

    private loadUserFromToken(): void {
        const token = this.getToken();
        if (token) {
            try {
                const payload = JSON.parse(atob(token.split('.')[1]));
                let role = 'USER';

                if (payload.roles && Array.isArray(payload.roles) && payload.roles.length > 0) {
                    const firstRole = payload.roles[0];
                    role = typeof firstRole === 'string' ? firstRole : (firstRole.authority || 'USER');
                } else if (payload.role) {
                    role = payload.role;
                }

                this.currentUser.set({
                    username: payload.sub,
                    role: role
                });
            } catch (e) {
                console.error('Error decoding token', e);
                // Fallback or logout if token is invalid
                this.logout();
            }
        }
    }
}


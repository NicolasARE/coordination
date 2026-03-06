import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { AuthService } from '../services/auth.service';
import { catchError } from 'rxjs/operators';
import { throwError } from 'rxjs';
import { Router } from '@angular/router';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
    const authService = inject(AuthService);
    const router = inject(Router);
    const token = authService.getToken();

    // Clone the request and add the authorization header if token exists
    let authReq = req;
    if (token && !req.url.includes('/auth/login')) {
        authReq = req.clone({
            setHeaders: {
                Authorization: `Bearer ${token}`
            }
        });
    }

    // Handle the request and catch authentication errors
    return next(authReq).pipe(
        catchError((error) => {
            if (error.status === 401 || error.status === 403) {
                // Token expired or invalid, logout and redirect to login
                authService.logout();
                router.navigate(['/login']);
            }
            return throwError(() => error);
        })
    );
};

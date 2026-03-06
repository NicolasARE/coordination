import { Component, signal } from '@angular/core';
import { Router } from '@angular/router';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { AuthService } from '../services/auth.service';

@Component({
    selector: 'app-login',
    imports: [CommonModule, ReactiveFormsModule],
    templateUrl: './login.html',
    styleUrl: './login.scss',
    standalone: true
})
export class LoginComponent {
    loginForm: FormGroup;
    loading = signal<boolean>(false);
    error = signal<string | null>(null);

    constructor(
        private fb: FormBuilder,
        private authService: AuthService,
        private router: Router
    ) {
        this.loginForm = this.fb.group({
            username: ['', [Validators.required]],
            password: ['', [Validators.required, Validators.minLength(3)]]
        });
    }

    onSubmit(): void {
        if (this.loginForm.valid) {
            this.loading.set(true);
            this.error.set(null);

            this.authService.login(this.loginForm.value).subscribe({
                next: () => {
                    this.loading.set(false);
                    this.router.navigate(['/']);
                },
                error: (err) => {
                    this.loading.set(false);
                    this.error.set('Identifiants invalides. Veuillez réessayer.');
                    console.error('Login error:', err);
                }
            });
        } else {
            this.error.set('Veuillez remplir tous les champs correctement.');
        }
    }

    get username() {
        return this.loginForm.get('username');
    }

    get password() {
        return this.loginForm.get('password');
    }
}

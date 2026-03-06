import { Routes } from '@angular/router';
import { NoteListComponent } from './note-list/note-list';
import { NoteDetailComponent } from './note-detail/note-detail';
import { LoginComponent } from './login/login';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [
    { path: 'login', component: LoginComponent },
    { path: '', component: NoteListComponent, canActivate: [authGuard] },
    { path: 'note/:id', component: NoteDetailComponent, canActivate: [authGuard] }
];

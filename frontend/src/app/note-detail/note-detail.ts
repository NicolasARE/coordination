import { Component, OnInit, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { NoteService } from '../services/note';
import { AuthService } from '../services/auth.service';
import { NoteModel } from '../models/note';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-note-detail',
    imports: [CommonModule],
    templateUrl: './note-detail.html',
    styleUrl: './note-detail.scss',
    standalone: true
})
export class NoteDetailComponent implements OnInit {
    note = signal<NoteModel | null>(null);
    loading = signal<boolean>(true);
    error = signal<string | null>(null);

    constructor(
        private route: ActivatedRoute,
        private router: Router,
        private noteService: NoteService,
        public authService: AuthService
    ) { }

    ngOnInit(): void {
        const id = this.route.snapshot.paramMap.get('id');
        if (id) {
            this.loadNote(Number(id));
        } else {
            this.error.set('ID de note invalide');
            this.loading.set(false);
        }
    }

    loadNote(id: number): void {
        this.noteService.getNoteById(id).subscribe({
            next: (note) => {
                this.note.set(note);
                this.loading.set(false);
            },
            error: (err) => {
                this.error.set('Erreur lors du chargement de la note');
                this.loading.set(false);
                console.error('Error loading note:', err);
            }
        });
    }

    deleteNote(): void {
        const id = this.note()?.id;
        if (id && confirm('Êtes-vous sûr de vouloir supprimer cette note ?')) {
            this.noteService.deleteNote(id).subscribe({
                next: () => {
                    this.router.navigate(['/']);
                },
                error: (err) => {
                    this.error.set('Erreur lors de la suppression de la note');
                    console.error('Error deleting note:', err);
                }
            });
        }
    }

    goBack(): void {
        this.router.navigate(['/']);
    }
}

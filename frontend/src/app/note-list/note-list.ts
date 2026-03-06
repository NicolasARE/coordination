import { Component, OnInit, signal } from '@angular/core';
import { Router } from '@angular/router';
import { NoteModel } from '../models/note';
import { Note } from '../note/note';
import { NoteService } from '../services/note';
import { AuthService } from '../services/auth.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-note-list',
  imports: [Note, CommonModule],
  templateUrl: './note-list.html',
  styleUrl: './note-list.scss',
})
export class NoteListComponent implements OnInit {
  notes = signal<NoteModel[]>([]);

  constructor(
    private noteService: NoteService,
    public authService: AuthService,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.loadNotes();
  }

  loadNotes() {
    this.noteService.getNotes().subscribe((notes) => {
      this.notes.set(notes);
    });
  }

  deleteNote(id: number, event: Event) {
    event.stopPropagation(); // Prevent navigation to note detail
    event.preventDefault(); // Prevent default behavior
    if (confirm('Are you sure you want to delete this note?')) {
      this.noteService.deleteNote(id).subscribe(() => {
        this.loadNotes(); // Refresh list
      });
    }
  }

  navigateToNote(id: number): void {
    this.router.navigate(['/note', id]);
  }
}

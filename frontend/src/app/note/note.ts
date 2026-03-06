import { Component, Input } from '@angular/core';
import { NoteModel } from '../models/note';

@Component({
  selector: 'app-note',
  imports: [],
  templateUrl: './note.html',
  styleUrl: './note.scss',
})
export class Note {
  @Input({ required: true }) note!: NoteModel;
}

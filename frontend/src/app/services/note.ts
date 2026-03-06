import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { NoteModel } from '../models/note';

@Injectable({
  providedIn: 'root'
})
export class NoteService {

  private apiUrl = '/api/notes';

  constructor(private http: HttpClient) { }

  createNote(note: NoteModel): Observable<NoteModel> {
    return this.http.post<NoteModel>(this.apiUrl, note);
  }

  deleteNote(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  getNotes(): Observable<NoteModel[]> {
    return this.http.get<NoteModel[]>(this.apiUrl).pipe(
      catchError(error => {
        console.warn('Backend API failed, using fallback mock data:', error);
        return of([
          new NoteModel(1, 'Note 1 (Mock)', 'Content 1'),
          new NoteModel(2, 'Note 2 (Mock)', 'Content 2'),
          new NoteModel(3, 'Note 3 (Mock)', 'Content 3')
        ]);
      })
    );
  }

  getNoteById(id: number): Observable<NoteModel> {
    return this.http.get<NoteModel>(`${this.apiUrl}/${id}`).pipe(
      catchError(error => {
        console.warn('Backend API failed, using fallback mock data:', error);
        return of(new NoteModel(id, `Note ${id} (Mock)`, `Voici le contenu de la note ${id}`));
      })
    );
  }
}

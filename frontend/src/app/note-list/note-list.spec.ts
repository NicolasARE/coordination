import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NoteListComponent } from './note-list';
import { NoteService } from '../services/note';
import { AuthService } from '../services/auth.service';
import { Router } from '@angular/router';
import { of } from 'rxjs';
import { NoteModel } from '../models/note';

describe('NoteListComponent', () => {
  let component: NoteListComponent;
  let fixture: ComponentFixture<NoteListComponent>;
  let mockNoteService: any;
  let mockAuthService: any;
  let mockRouter: any;

  const mockNotes: NoteModel[] = [
    { id: 1, title: 'Note 1', content: 'Content 1' },
    { id: 2, title: 'Note 2', content: 'Content 2' }
  ];

  beforeEach(async () => {
    mockNoteService = {
      getNotes: jest.fn().mockReturnValue(of(mockNotes)),
      deleteNote: jest.fn().mockReturnValue(of({}))
    };

    mockAuthService = {
      isAdmin: jest.fn().mockReturnValue(false),
      currentUser: jest.fn().mockReturnValue({ username: 'testuser' })
    };

    mockRouter = {
      navigate: jest.fn()
    };

    await TestBed.configureTestingModule({
      imports: [NoteListComponent],
      providers: [
        { provide: NoteService, useValue: mockNoteService },
        { provide: AuthService, useValue: mockAuthService },
        { provide: Router, useValue: mockRouter }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(NoteListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should load all notes on init', () => {
    expect(mockNoteService.getNotes).toHaveBeenCalled();
    expect(component.notes()).toEqual(mockNotes);
    expect(component.notes().length).toBe(2);
  });

  it('should navigate to note detail on click', () => {
    component.navigateToNote(1);
    expect(mockRouter.navigate).toHaveBeenCalledWith(['/note', 1]);
  });

  it('should call deleteNote and refresh list when confirmed', () => {
    // Mock window.confirm
    jest.spyOn(window, 'confirm').mockReturnValue(true);
    const event = { stopPropagation: jest.fn(), preventDefault: jest.fn() } as any;

    component.deleteNote(1, event);

    expect(event.stopPropagation).toHaveBeenCalled();
    expect(event.preventDefault).toHaveBeenCalled();
    expect(mockNoteService.deleteNote).toHaveBeenCalledWith(1);
    expect(mockNoteService.getNotes).toHaveBeenCalledTimes(2); // once in ngOnInit, once after delete
  });
});

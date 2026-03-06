import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NoteDetailComponent } from './note-detail';
import { ActivatedRoute, Router } from '@angular/router';
import { NoteService } from '../services/note';
import { AuthService } from '../services/auth.service';
import { of, throwError } from 'rxjs';

describe('NoteDetailComponent', () => {
    let component: NoteDetailComponent;
    let fixture: ComponentFixture<NoteDetailComponent>;
    let mockNoteService: any;
    let mockActivatedRoute: any;
    let mockRouter: any;
    let mockAuthService: any;

    const mockNote = { id: 1, title: 'Test Note', content: 'Test Content' };

    beforeEach(async () => {
        mockNoteService = {
            getNoteById: jest.fn().mockReturnValue(of(mockNote)),
            deleteNote: jest.fn().mockReturnValue(of({}))
        };

        mockActivatedRoute = {
            snapshot: {
                paramMap: {
                    get: jest.fn().mockReturnValue('1')
                }
            }
        };

        mockRouter = {
            navigate: jest.fn()
        };

        mockAuthService = {
            isAdmin: jest.fn().mockReturnValue(true)
        };

        await TestBed.configureTestingModule({
            imports: [NoteDetailComponent],
            providers: [
                { provide: NoteService, useValue: mockNoteService },
                { provide: ActivatedRoute, useValue: mockActivatedRoute },
                { provide: Router, useValue: mockRouter },
                { provide: AuthService, useValue: mockAuthService }
            ]
        })
            .compileComponents();

        fixture = TestBed.createComponent(NoteDetailComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });

    it('should load note on init', () => {
        expect(mockNoteService.getNoteById).toHaveBeenCalledWith(1);
        expect(component.note()).toEqual(mockNote);
    });

    it('should call deleteNote and navigate back on success', () => {
        jest.spyOn(window, 'confirm').mockReturnValue(true);
        component.deleteNote();
        expect(mockNoteService.deleteNote).toHaveBeenCalledWith(1);
        expect(mockRouter.navigate).toHaveBeenCalledWith(['/']);
    });
});

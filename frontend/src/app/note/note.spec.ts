import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Note } from './note';

describe('Note', () => {
  let component: Note;
  let fixture: ComponentFixture<Note>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Note]
    })
      .compileComponents();

    fixture = TestBed.createComponent(Note);
    component = fixture.componentInstance;
    component.note = { id: 1, title: 'Test Note', content: 'Test Content' };
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

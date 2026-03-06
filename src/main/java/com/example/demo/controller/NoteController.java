package com.example.demo.controller;

import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import org.springframework.web.bind.annotation.*;
import com.example.demo.entity.Note;
import com.example.demo.service.NoteService;
import java.util.List;

@RestController
@RequestMapping("/notes")
@SecurityRequirement(name = "bearerAuth")
public class NoteController {

	private final NoteService noteService;

	public NoteController(NoteService noteService) {
		this.noteService = noteService;
	}

	@GetMapping
	public List<Note> getAllNotes() {
		return noteService.getAll();
	}

	@GetMapping("/{id}")
	public Note getNoteById(@PathVariable Long id) {
		return noteService.getNoteById(id);
	}

	@PostMapping
	public Note createNote(@RequestBody Note note) {
		return noteService.upSert(note);
	}

	@DeleteMapping("/{id}")
	public void deleteNote(@PathVariable Long id) {
		noteService.delete(id);
	}
}

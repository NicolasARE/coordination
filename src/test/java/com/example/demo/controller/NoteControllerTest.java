package com.example.demo.controller;

import com.example.demo.entity.Note;
import com.example.demo.service.NoteService;
import com.example.demo.service.TokenService;
import com.example.demo.security.JwtUtil;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.http.MediaType;
import org.springframework.security.test.context.support.WithMockUser;
import org.springframework.test.web.servlet.MockMvc;

import static org.springframework.security.test.web.servlet.request.SecurityMockMvcRequestPostProcessors.csrf;

import java.util.Arrays;
import java.util.List;

import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@WebMvcTest(NoteController.class)
class NoteControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @MockitoBean
    private NoteService noteService;

    @MockitoBean
    private TokenService tokenService;

    @MockitoBean
    private JwtUtil jwtUtil;

    @Test
    @WithMockUser(username = "testuser", roles = { "USER" })
    void testGetAll() throws Exception {
        // Arrange
        Note note1 = new Note();
        note1.setId(1L);
        note1.setTitle("Note 1");
        note1.setContent("Content 1");

        Note note2 = new Note();
        note2.setId(2L);
        note2.setTitle("Note 2");
        note2.setContent("Content 2");

        List<Note> notes = Arrays.asList(note1, note2);
        when(noteService.getAll()).thenReturn(notes);

        // Act & Assert
        mockMvc.perform(get("/notes")
                .contentType(MediaType.APPLICATION_JSON))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.length()").value(2))
                .andExpect(jsonPath("$[0].id").value(1))
                .andExpect(jsonPath("$[0].title").value("Note 1"))
                .andExpect(jsonPath("$[1].id").value(2))
                .andExpect(jsonPath("$[1].title").value("Note 2"));
    }

    @Test
    @WithMockUser(username = "testuser", roles = { "USER" })
    void testGetById() throws Exception {
        Note note = new Note();
        note.setId(1L);
        note.setTitle("Test Note");
        when(noteService.getNoteById(1L)).thenReturn(note);

        mockMvc.perform(get("/notes/1"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.id").value(1))
                .andExpect(jsonPath("$.title").value("Test Note"));
    }

    @Test
    @WithMockUser(username = "admin", roles = { "ADMIN" })
    void testCreate() throws Exception {
        Note note = new Note();
        note.setTitle("New Note");
        note.setContent("New Content");

        Note savedNote = new Note();
        savedNote.setId(1L);
        savedNote.setTitle("New Note");
        savedNote.setContent("New Content");

        when(noteService.upSert(org.mockito.ArgumentMatchers.any(Note.class))).thenReturn(savedNote);

        mockMvc.perform(org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post("/notes")
                .with(csrf())
                .contentType(MediaType.APPLICATION_JSON)
                .content(new ObjectMapper().writeValueAsString(note)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.id").value(1))
                .andExpect(jsonPath("$.title").value("New Note"));
    }

    @Test
    @WithMockUser(username = "admin", roles = { "ADMIN" })
    void testDelete() throws Exception {
        mockMvc.perform(org.springframework.test.web.servlet.request.MockMvcRequestBuilders.delete("/notes/1")
                .with(csrf()))
                .andExpect(status().isOk());
    }
}

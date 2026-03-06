package com.example.demo.config;

import com.example.demo.entity.Note;
import com.example.demo.repository.NoteRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class NoteInitializer {

    @Bean
    public CommandLineRunner initNotes(NoteRepository noteRepository) {
        return args -> {
            if (noteRepository.count() == 0) {
                Note note1 = new Note();
                note1.setTitle("Backend Note 1");
                note1.setContent("This note comes from the Spring Boot backend!");
                noteRepository.save(note1);

                Note note2 = new Note();
                note2.setTitle("Backend Note 2");
                note2.setContent("Everything is connected!");
                noteRepository.save(note2);

                Note note3 = new Note();
                note3.setTitle("Backend Note 3");
                note3.setContent("This is the third note added via seed data.");
                noteRepository.save(note3);

                Note note4 = new Note();
                note4.setTitle("Backend Note 4");
                note4.setContent("Fourth note reporting in!");
                noteRepository.save(note4);

                Note note5 = new Note();
                note5.setTitle("Backend Note 5");
                note5.setContent("Fifth note, concluding the set.");
                noteRepository.save(note5);

                System.out.println("Default notes created in backend.");
            }
        };
    }
}

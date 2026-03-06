package com.example.demo.config;

import com.example.demo.entity.User;
import com.example.demo.repository.UserRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;

@Configuration
public class DataLoader {

    @Bean
    CommandLineRunner initDatabase(UserRepository userRepository) {
        return args -> {
            // Check if users already exist
            if (userRepository.count() == 0) {
                BCryptPasswordEncoder encoder = new BCryptPasswordEncoder();

                // Create user with password "password"
                User user = new User("user", encoder.encode("password"), "USER");
                userRepository.save(user);

                // Create admin with password "password"
                User admin = new User("admin", encoder.encode("password"), "ADMIN");
                userRepository.save(admin);

                System.out.println("✅ Test users created: user/password and admin/password");
            } else {
                System.out.println("✅ Users already exist in database");
            }
        };
    }
}

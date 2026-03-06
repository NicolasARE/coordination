package com.example.demo.service;

import com.example.demo.security.JwtUtil;
import io.jsonwebtoken.Claims;
import io.jsonwebtoken.impl.DefaultClaims;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.Mock;
import org.mockito.MockitoAnnotations;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetails;

import java.util.Collections;
import java.util.Date;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyMap;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.*;

class TokenServiceTest {

    private TokenService tokenService;

    @Mock
    private JwtUtil jwtUtil;

    @BeforeEach
    void setUp() {
        MockitoAnnotations.openMocks(this);
        tokenService = new TokenService(jwtUtil);
    }

    @Test
    void testGenerateToken() {
        UserDetails userDetails = new User("testuser", "password",
                Collections.singletonList(new SimpleGrantedAuthority("ROLE_USER")));

        when(jwtUtil.createToken(any(), eq("testuser"))).thenReturn("test.jwt.token");

        String token = tokenService.generateToken(userDetails);

        assertEquals("test.jwt.token", token);
        verify(jwtUtil).createToken(anyMap(), eq("testuser"));
    }

    @Test
    void testExtractUsername() {
        Claims claims = new DefaultClaims();
        claims.setSubject("testuser");
        when(jwtUtil.extractAllClaims("test.jwt.token")).thenReturn(claims);

        String username = tokenService.extractUsername("test.jwt.token");

        assertEquals("testuser", username);
    }

    @Test
    void testValidateToken_Valid() {
        UserDetails userDetails = new User("testuser", "password", Collections.emptyList());
        Claims claims = new DefaultClaims();
        claims.setSubject("testuser");
        claims.setExpiration(new Date(System.currentTimeMillis() + 10000));

        when(jwtUtil.extractAllClaims("test.jwt.token")).thenReturn(claims);

        assertTrue(tokenService.validateToken("test.jwt.token", userDetails));
    }

    @Test
    void testValidateToken_InvalidUser() {
        UserDetails userDetails = new User("otheruser", "password", Collections.emptyList());
        Claims claims = new DefaultClaims();
        claims.setSubject("testuser");
        claims.setExpiration(new Date(System.currentTimeMillis() + 10000));

        when(jwtUtil.extractAllClaims("test.jwt.token")).thenReturn(claims);

        assertFalse(tokenService.validateToken("test.jwt.token", userDetails));
    }

    @Test
    void testValidateToken_Expired() {
        UserDetails userDetails = new User("testuser", "password", Collections.emptyList());
        Claims claims = new DefaultClaims();
        claims.setSubject("testuser");
        claims.setExpiration(new Date(System.currentTimeMillis() - 10000));

        when(jwtUtil.extractAllClaims("test.jwt.token")).thenReturn(claims);

        assertFalse(tokenService.validateToken("test.jwt.token", userDetails));
    }
}

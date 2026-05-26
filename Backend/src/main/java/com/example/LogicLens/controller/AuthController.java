package com.example.LogicLens.controller;

import com.example.LogicLens.dto.AuthResponse;
import com.example.LogicLens.dto.LoginRequest;
import com.example.LogicLens.dto.SignupRequest;
import com.example.LogicLens.service.auth;

import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "http://localhost:5173")

public class AuthController {

    private final auth auth;

    public AuthController(
            auth auth
    ) {
        this.auth = auth;
    }

    @PostMapping("/signup")
    public AuthResponse signup(
            @RequestBody
            SignupRequest request
    ) {

        String token =
                auth.signup(
                        request
                );

        return new AuthResponse(
                token
        );
    }

    @PostMapping("/login")
    public AuthResponse login(
            @RequestBody
            LoginRequest request
    ) {

        String token =
                auth.login(
                        request
                );

        return new AuthResponse(
                token
        );
    }
}
package com.example.LogicLens.controller;

import com.example.LogicLens.entity.User;
import com.example.LogicLens.repository.UserRepository;
import com.example.LogicLens.security.JwtUtil;

import jakarta.servlet.http.HttpServletRequest;

import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/user")
@CrossOrigin(
        origins =
                "http://localhost:5173"
)

public class UserController {

    private final UserRepository
            userRepository;

    private final JwtUtil
            jwtUtil;

    public UserController(
            UserRepository userRepository,
            JwtUtil jwtUtil
    ) {

        this.userRepository =
                userRepository;

        this.jwtUtil =
                jwtUtil;
    }

    @GetMapping(
            "/profile"
    )

    public User getProfile(
            HttpServletRequest request
    ) {

        String authHeader =
                request.getHeader(
                        "Authorization"
                );

        if (
                authHeader == null
                        ||
                        !authHeader.startsWith(
                                "Bearer "
                        )
        ) {

            throw new RuntimeException(
                    "Token missing"
            );
        }

        String token =
                authHeader.substring(
                        7
                );

        String email =
                jwtUtil.extractUsername(
                        token
                );

        return userRepository
                .findByEmail(
                        email
                )
                .orElseThrow(
                        () ->
                                new RuntimeException(
                                        "User not found"
                                )
                );
    }
}
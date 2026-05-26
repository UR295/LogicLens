package com.example.LogicLens.service;

import com.example.LogicLens.dto.LoginRequest;
import com.example.LogicLens.dto.SignupRequest;
import com.example.LogicLens.entity.User;
import com.example.LogicLens.repository.UserRepository;
import com.example.LogicLens.security.JwtUtil;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import java.time.LocalDate;

@Service
public class auth {

    private final UserRepository
            userRepository;

    private final PasswordEncoder
            passwordEncoder;

    private final JwtUtil
            jwtUtil;

    public auth(
            UserRepository userRepository,
            PasswordEncoder passwordEncoder,
            JwtUtil jwtUtil
    ) {

        this.userRepository =
                userRepository;

        this.passwordEncoder =
                passwordEncoder;

        this.jwtUtil =
                jwtUtil;
    }

    public String signup(
            SignupRequest request
    ) {

        if (
                userRepository
                        .findByEmail(
                                request.getEmail()
                        )
                        .isPresent()
        ) {

            throw new RuntimeException(
                    "Email already exists"
            );
        }

        User user =
                new User();

        user.setName(
                request.getName()
        );

        user.setEmail(
                request.getEmail()
        );

        user.setPassword(
                passwordEncoder.encode(
                        request.getPassword()
                )
        );

        user.setJoinedDate(
        LocalDate.now()
        );

        userRepository.save(
                user
        );

        return jwtUtil.generateToken(
                user.getEmail()
        );
    }

    public String login(
            LoginRequest request
    ) {

        User user =
                userRepository
                        .findByEmail(
                                request.getEmail()
                        )
                        .orElseThrow(
                                () ->
                                        new RuntimeException(
                                                "User not found"
                                        )
                        );

        boolean matches =
                passwordEncoder.matches(
                        request.getPassword(),
                        user.getPassword()
                );

        if (
                !matches
        ) {

            throw new RuntimeException(
                    "Invalid password"
            );
        }

        return jwtUtil.generateToken(
                user.getEmail()
        );
    }
}
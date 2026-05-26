package com.example.LogicLens.controller;

import com.example.LogicLens.dto.CodeRequest;
import com.example.LogicLens.service.GeminiService;

import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/ai")
@CrossOrigin(
        origins =
                "http://localhost:5173"
)

public class AiController {

    private final GeminiService
            geminiService;

    public AiController(
            GeminiService geminiService
    ) {

        this.geminiService =
                geminiService;
    }

    @PostMapping("/analyze")
    public String analyze(
            @RequestBody
            CodeRequest request
    ) {

        return geminiService
                .analyzeCode(
                        request
                );
    }
}
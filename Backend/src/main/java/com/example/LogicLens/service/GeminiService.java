package com.example.LogicLens.service;

import com.example.LogicLens.dto.CodeRequest;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Service;
import org.springframework.web.reactive.function.client.WebClient;

import java.util.Map;

@Service
public class GeminiService {

    @Value("${gemini.api.key}")
    private String apiKey;

    private final WebClient webClient =
            WebClient.builder()
                    .baseUrl(
                            "https://generativelanguage.googleapis.com"
                    )
                    .build();

    public String analyzeCode(
            CodeRequest request
    ) {

        System.out.println(
                "API KEY: " +
                apiKey
        );

        String prompt =
                """
Analyze this DSA code.

Return ONLY valid JSON.

Format:

{
  "algorithm": "",
  "timeComplexity": "",
  "spaceComplexity": "",
  "steps": [
    {
      "array": [],
      "comparing": [],
      "message": ""
    }
  ]
}

Language:
%s

Code:
%s
"""
                .formatted(
                        request.getLanguage(),
                        request.getCode()
                );

        Map<String, Object> requestBody =
                Map.of(
                        "contents",
                        new Object[]{
                                Map.of(
                                        "parts",
                                        new Object[]{
                                                Map.of(
                                                        "text",
                                                        prompt
                                                )
                                        }
                                )
                        }
                );

        try {

    return webClient
            .post()
            .uri(
                    "/v1beta/models/gemini-1.5-flash-latest:generateContent?key="
                            + apiKey
            )
            .contentType(
                    MediaType.APPLICATION_JSON
            )
            .bodyValue(
                    requestBody
            )
            .retrieve()
            .bodyToMono(
                    String.class
            )
            .block();

} catch (Exception e) {

    e.printStackTrace();

    return """
{
  "algorithm":"Unavailable",
  "timeComplexity":"--",
  "spaceComplexity":"--",
  "steps":[
    {
      "array":[],
      "comparing":[],
      "message":"Gemini API error"
    }
  ]
}
""";
}
    }
}
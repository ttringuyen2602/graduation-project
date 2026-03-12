package com.soju.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.soju.dto.GeminiRequest;
import com.soju.dto.GeminiResponse;
import com.soju.model.recommendation.FeatureExtractionResult;
import com.soju.util.JSONUtil;
import com.soju.util.PromptBuilder;
import lombok.RequiredArgsConstructor;
import lombok.extern.java.Log;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.util.ArrayList;
import java.util.List;
import java.util.logging.Level;

@Service
@RequiredArgsConstructor
@Log
public class ThirdPartyChatService {
    private static final String GEMINI_URL = "https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent";

    @Value("${api-key.gemini}")
    private String apiKey;

    private final ObjectMapper objectMapper;
    private final RestTemplate restTemplate;
    private final JSONUtil jsonUtil;

    public FeatureExtractionResult analyzeMessage(String userMessage) {
        try {
            GeminiResponse body = callGemini(userMessage);

            String text = extractText(body);
            if (text == null) return emptyResult();

            JsonNode root = jsonUtil.parse(text);
            if (root == null || !root.has("features") || !root.get("features").isArray()) {
                return emptyResult();
            }

            FeatureExtractionResult result = objectMapper.treeToValue(root, FeatureExtractionResult.class);

            result.setFeatures(new ArrayList<>(result.getFeatures()));
            return result;

        } catch (Exception e) {
            throw new RuntimeException(e);
        }
    }

    private GeminiResponse callGemini(String userMessage) {
        String prompt = PromptBuilder.buildForGemini(userMessage);

        GeminiRequest request = new GeminiRequest(
            List.of(new GeminiRequest.Content(
                List.of(new GeminiRequest.Part(prompt))
            )),
            new GeminiRequest.GenerationConfig(0.1, 4196)
        );

        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_JSON);
        headers.set("x-goog-api-key", apiKey);

        ResponseEntity<GeminiResponse> response = restTemplate.postForEntity(
            GEMINI_URL,
            new HttpEntity<>(request, headers),
            GeminiResponse.class
        );

        GeminiResponse body = response.getBody();
        if (body == null || body.getCandidates() == null || body.getCandidates().isEmpty()) {
            return new GeminiResponse();
        }

        log.log(Level.INFO, body.toString());
        return body;
    }

    private String extractText(GeminiResponse body) {
        try {
            String text = body.getCandidates()
                .getFirst()
                .getContent()
                .getParts()
                .getFirst()
                .getText()
                .trim();

            if (!text.endsWith("}")) {
                log.log(Level.WARNING, "Truncated JSON from Gemini:\n{0}", text);
                return null;
            }

            return text;
        } catch (Exception e) {
            return "";
        }
    }

    private FeatureExtractionResult emptyResult() {
        return new FeatureExtractionResult(
            new ArrayList<>(),
            new ArrayList<>()
        );
    }
}

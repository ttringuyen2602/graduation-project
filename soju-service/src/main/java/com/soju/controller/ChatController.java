package com.soju.controller;

import com.soju.model.recommendation.FeatureExtractionResult;
import com.soju.service.RecommendationService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
@RequestMapping("/chat")
@RequiredArgsConstructor
public class ChatController {
    final RecommendationService rcmService;

    @PostMapping("/analyze")
    public Object analyze(@RequestBody Map<String, String> body) {
        return rcmService.recommendMenuItem(body.get("message"));
    }
}

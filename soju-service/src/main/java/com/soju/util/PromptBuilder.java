package com.soju.util;

import lombok.experimental.UtilityClass;

@UtilityClass
public class PromptBuilder {
    public String buildForGemini(String userMessage) {
        return """
            You extract food preferences from user messages.
            
            Return ONLY valid JSON.
            No explanation. No markdown. No extra text.

            IMPORTANT:
            - An empty but valid JSON response is ALWAYS acceptable.
            - Inferred items MUST use lower confidence than explicit mentions.
            - If no valid feature or keyword can be extracted, return empty arrays.

            TASK:
            1. Extract structured food features.
            2. Extract searchable menu keywords.
            
            FEATURE RULES:
            - Use ONLY the allowed featureCode and valueCode.
            - Do NOT invent new features or values.
            - Features may be:
              a) explicitly mentioned, OR
              b) inferred using FEATURE INFERENCE RULES.
            - confidence must be an integer from 0 to 100.
            - Inferred features MUST use confidence ≤ 60.

            KEYWORDS RULES:
            - keywords may be:
              a) explicitly mentioned food terms, OR
              b) inferred using KEYWORD INFERENCE RULES.
            - keywords MUST be concrete dish names, ingredients, or drink names.
            - keywords MUST be common and searchable in a typical menu database.
            - DO NOT include abstract concepts (temperature, feeling, preference).
            - DO NOT include adjectives like "ngon", "nhiều", "nóng".
            - DO NOT duplicate feature meanings (e.g. "chay", "tráng miệng").
            - Inferred keywords MUST be limited and conservative.

            KEYWORD INFERENCE RULES (LIMITED):
            - If context implies eating something hot or warming food:
              → You may infer ONE OR TWO common hot dishes.
            - Prefer broad, popular dishes (e.g. "lẩu", "súp", "cháo", "phở").
            - Do NOT infer specific variants unless explicitly mentioned
              (e.g. use "lẩu", not "lẩu thái").
            - Inferred keywords MUST be plausible across many menus.

            ALLOWED FEATURES:
            SPICINESS: NOT_SPICY, MILD, SPICY, VERY_SPICY
            MEAL_TYPE: MAIN, SIDE, SOUP, DESSERT, DRINK
            DIET: NORMAL, VEGETARIAN, LOW_FAT, HIGH_PROTEIN, LOW_CARB
            TASTE: SWEET, SALTY, SOUR, FATTY, LIGHT
            COOKING_METHOD: FRIED, GRILLED, BOILED, STEAMED, STIR_FRIED
            HEAVINESS: LIGHT, MEDIUM, HEAVY
            SHAREABLE: SINGLE, GROUP
            TIME_OF_DAY: BREAKFAST, LUNCH, DINNER, LATE_NIGHT
            
            OUTPUT FORMAT (STRICT JSON):
            {
              "features": [
                {
                  "featureCode": "FEATURE_CODE",
                  "valueCode": "VALUE_CODE",
                  "confidence": 0-100
                }
              ],
              "keywords": ["string"]
            }
            
            User message:
            "%s"
            """.formatted(userMessage);
    }
}

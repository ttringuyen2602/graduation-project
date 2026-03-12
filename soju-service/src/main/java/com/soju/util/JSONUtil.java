package com.soju.util;

import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import lombok.RequiredArgsConstructor;
import lombok.extern.java.Log;
import org.springframework.stereotype.Component;

import java.util.Optional;
import java.util.logging.Level;

@Component
@RequiredArgsConstructor
@Log
public class JSONUtil {
    final ObjectMapper objectMapper;

    public String stringify(Object object) {
        try {
            return objectMapper.writeValueAsString(object);
        } catch (Exception e) {
            log.log(Level.WARNING, "soju-admin-service >> JSONUtil >> stringify >> Exception: ", e);
            return "";
        }
    }

    public <T> Optional<T> parse(String json, TypeReference<T> clazz) {
        try {
            return Optional.ofNullable(objectMapper.readValue(json, clazz));
        } catch (Exception e) {
            log.log(Level.WARNING, "soju-admin-service >> JSONUtil >> parse >> Exception: ", e);
            return Optional.empty();
        }
    }

    public JsonNode parse(String json) {
        try {
            return objectMapper.readTree(json);
        } catch (Exception e) {
            log.log(Level.WARNING, "soju-admin-service >> JSONUtil >> parse >> Exception: ", e);
            return null;
        }
    }
}

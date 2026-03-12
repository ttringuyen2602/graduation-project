package com.soju.service;

import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestTemplate;

@Component
public class HttpService {
    RestTemplate restTemplate = new RestTemplate();

    <T> T post(String path, Object body, Class<T> clazz, HttpHeaders headers) {
        if (headers == null) {
            headers = new HttpHeaders();
        }

        if (!headers.containsKey("Content-Type")) {
            headers.set("Content-Type", "application/json");
        }

        HttpEntity<Object> entity = new HttpEntity<>(body, headers);
        String url = "http://localhost:4444/soju-admin-service" + path;
        return restTemplate.postForEntity(url, entity, clazz).getBody();
    }
}

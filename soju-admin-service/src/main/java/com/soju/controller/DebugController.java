package com.soju.controller;

import lombok.RequiredArgsConstructor;
import org.springframework.cache.CacheManager;
import org.springframework.cache.caffeine.CaffeineCache;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/debug")
@RequiredArgsConstructor
public class DebugController {
    final CacheManager cacheManager;

    @GetMapping("/cache/all")
    public Map<String, Map<Object, Object>> showAll() {
        Map<String, Map<Object, Object>> result = new HashMap<>();

        for (String cacheName : cacheManager.getCacheNames()) {
            CaffeineCache cache = (CaffeineCache) cacheManager.getCache(cacheName);

            if (cache == null) continue;

            com.github.benmanes.caffeine.cache.Cache<Object, Object> nativeCache = cache.getNativeCache();

            // Lấy toàn bộ key-value
            Map<Object, Object> data = new HashMap<>(nativeCache.asMap());

            result.put(cacheName, data);
        }

        return result;
    }
}

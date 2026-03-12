package com.soju.config;

import com.github.benmanes.caffeine.cache.Caffeine;
import lombok.NonNull;
import org.springframework.cache.Cache;
import org.springframework.cache.annotation.EnableCaching;
import org.springframework.cache.caffeine.CaffeineCache;
import org.springframework.cache.caffeine.CaffeineCacheManager;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.util.concurrent.TimeUnit;

@Configuration
@EnableCaching
public class CacheConfig {
    @Bean
    public CaffeineCacheManager cacheManager() {
        CaffeineCacheManager caffeineCacheManager = new CaffeineCacheManager() {
            @Override
            @NonNull
            protected Cache createCaffeineCache(String name) {
                if (name.equals("system_config")) {
                    return new CaffeineCache(name, Caffeine.newBuilder().expireAfterWrite(1, TimeUnit.HOURS).build());
                }
                return super.createCaffeineCache(name);
            }
        };
        caffeineCacheManager.setCaffeine(Caffeine.newBuilder().expireAfterWrite(1, TimeUnit.MINUTES));
        return caffeineCacheManager;
    }
}

package com.soju.config;

import com.github.benmanes.caffeine.cache.Caffeine;
import lombok.NonNull;
import org.springframework.cache.Cache;
import org.springframework.cache.CacheManager;
import org.springframework.cache.annotation.EnableCaching;
import org.springframework.cache.caffeine.CaffeineCache;
import org.springframework.cache.caffeine.CaffeineCacheManager;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.util.List;
import java.util.concurrent.TimeUnit;

@Configuration
@EnableCaching
public class CacheConfig {
    @Bean
    public CacheManager cacheManager() {
        CaffeineCacheManager caffeineCacheManager = new CaffeineCacheManager() {
            @Override
            @NonNull
            protected Cache createCaffeineCache(@NonNull String name) {
                var longtimeCacheNames = List.of("systemConfig", "user.roleName", "user.status");

                if (longtimeCacheNames.contains(name)) {
                    return new CaffeineCache(name, Caffeine.newBuilder().expireAfterWrite(30, TimeUnit.MINUTES).build());
                }

                return super.createCaffeineCache(name);
            }
        };

        caffeineCacheManager.setCaffeine(Caffeine.newBuilder().expireAfterWrite(1, TimeUnit.MINUTES).maximumSize(10_000));
        return caffeineCacheManager;
    }
}

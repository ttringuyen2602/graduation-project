package com.soju.config;

import jakarta.annotation.PostConstruct;
import lombok.RequiredArgsConstructor;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
public class StartUpConfig {
    final JdbcTemplate jdbc;

    @PostConstruct
    void init() {

    }
}

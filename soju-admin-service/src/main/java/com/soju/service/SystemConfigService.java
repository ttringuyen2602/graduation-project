package com.soju.service;

import lombok.RequiredArgsConstructor;
import lombok.extern.java.Log;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.jdbc.core.namedparam.NamedParameterJdbcTemplate;
import org.springframework.stereotype.Repository;

import java.util.Map;
import java.util.logging.Level;

@Repository
@RequiredArgsConstructor
@Log
public class SystemConfigService {
    final NamedParameterJdbcTemplate namedJdbc;

    @Cacheable(cacheNames = "systemConfig", key = "#configKey")
    public String getConfig(String configKey) {
        try {
            return namedJdbc.queryForList(
                "SELECT config_value FROM system_config WHERE config_key = :configKey",
                Map.of("configKey", configKey),
                String.class
            ).stream().findFirst().orElse("");
        } catch (Exception e) {
            log.log(Level.WARNING, "soju-admin-service >> SystemConfigDAO >> getSystemConfig() >> Exception: ", e);
        }
        return "";
    }
}

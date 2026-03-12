package com.soju.service;

import lombok.RequiredArgsConstructor;
import lombok.extern.java.Log;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.jdbc.core.namedparam.NamedParameterJdbcTemplate;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Map;
import java.util.logging.Level;
import java.util.stream.Collectors;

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
            log.log(Level.WARNING, "soju-service >> SystemConfigDAO >> getSystemConfig() >> Exception: ", e);
        }
        return "";
    }

    public Map<String, String> getConfig(List<String> configKeyList) {
        return configKeyList.stream().collect(Collectors.toMap(configKey -> configKey, this::getConfig));
    }
}

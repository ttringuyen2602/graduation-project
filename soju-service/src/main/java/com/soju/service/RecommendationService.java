package com.soju.service;

import com.soju.model.GuestSession;
import com.soju.model.MenuItem;
import com.soju.model.Ngram;
import com.soju.model.recommendation.FeatureExtractionResult;
import com.soju.util.CommonUtil;
import com.soju.util.JSONUtil;
import constant.SysConConstant;
import lombok.RequiredArgsConstructor;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.core.namedparam.MapSqlParameterSource;
import org.springframework.jdbc.core.namedparam.NamedParameterJdbcTemplate;
import org.springframework.jdbc.core.namedparam.SqlParameterSource;
import org.springframework.stereotype.Service;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class RecommendationService {
    final ThirdPartyChatService chatService;
    final JdbcTemplate jdbc;
    final NamedParameterJdbcTemplate namedJdbc;
    final GuestSession guestSession;
    final JSONUtil jsonUtil;
    final SystemConfigService systemConfigService;
    final MenuService menuService;

    public List<MenuItem> recommendMenuItem(String message) {
        var analyzedResult = chatService.analyzeMessage(message);

        var timeSlot = new FeatureExtractionResult.FeatureItem("TIME_OF_DAY", CommonUtil.getCurrentTimeSlot(), 100);
        analyzedResult.getFeatures().add(timeSlot);

        namedJdbc.batchUpdate("""
                INSERT INTO session_feature_log (session_id, feature_code, value_code, confidence)
                VALUES (:sessionId, :featureCode, :valueCode, :confidence)
                """,
            analyzedResult.getFeatures().stream().map(fi -> new MapSqlParameterSource()
                .addValue("sessionId", guestSession.getSessionId())
                .addValue("featureCode", fi.getFeatureCode())
                .addValue("valueCode", fi.getValueCode())
                .addValue("confidence", fi.getConfidence())
            ).toList().toArray(SqlParameterSource[]::new)
        );

        var keywordGroups = analyzedResult.getKeywords().stream()
            .map(keyword -> {
                var ngrams = menuService.buildNgram(keyword).stream()
                    .map(Ngram::getValue)
                    .distinct()
                    .limit(5)
                    .collect(Collectors.toList());

                Map<String, Object> map = new HashMap<>();
                map.put("keyword", keyword);
                map.put("ngrams", ngrams);
                return map;
            })
            .filter(m -> !((List<?>) m.get("ngrams")).isEmpty())
            .toList();

        var result = jdbc.query(
            "CALL up_getRSMenuItemByFeature(?, ?)",
            (rs, i) -> new MenuItem(rs),
            jsonUtil.stringify(analyzedResult.getFeatures()),
            jsonUtil.stringify(keywordGroups)
        );
        result.forEach(x -> x.setImagePath(systemConfigService.getConfig(SysConConstant.IMAGE_BASE_URL) + x.getImagePath()));
        return result;
    }
}

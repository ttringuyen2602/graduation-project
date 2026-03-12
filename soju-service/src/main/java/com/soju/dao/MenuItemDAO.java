package com.soju.dao;

import com.soju.model.recommendation.RecommendedMenuItem;
import com.soju.util.CommonUtil;
import lombok.RequiredArgsConstructor;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
@RequiredArgsConstructor
public class MenuItemDAO {
    final JdbcTemplate jdbc;

    @Cacheable(cacheNames = "recommendation.popularityMI")
    public List<RecommendedMenuItem> getPopularityMenuItem() {
        return jdbc.query("CALL up_getRSPopularityScore(?)", (rs, i) -> new RecommendedMenuItem(rs), CommonUtil.getCurrentTimeSlot());
    }
}

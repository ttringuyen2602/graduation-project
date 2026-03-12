package com.soju.model.recommendation;

import com.soju.util.SQLUtil;
import lombok.Data;

import java.sql.ResultSet;

@Data
public class RecommendedMenuItem {
    private Integer menuItemId;
    private Integer popularityScore;

    public RecommendedMenuItem(ResultSet rs) {
        menuItemId = SQLUtil.getResult(rs, "menu_item_id", Integer.class);
        popularityScore = SQLUtil.getResult(rs, "popularity_score", Integer.class);
    }
}

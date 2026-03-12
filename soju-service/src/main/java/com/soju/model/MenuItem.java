package com.soju.model;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.soju.util.SQLUtil;
import lombok.*;

import java.sql.ResultSet;

@Data
@NoArgsConstructor
@AllArgsConstructor
@With
public class MenuItem {
    private Integer id;
    private String name;
    private long price;
    @JsonProperty("isAvailable")
    private boolean isAvailable;
    private int discount;
    private int rating;
    private String description;
    private Integer categoryId;
    private String categoryName;
    private Long imageId;
    private String imagePath;

    public MenuItem(ResultSet resultSet) {
        id = SQLUtil.getResult(resultSet, "id", Integer.class);
        name = SQLUtil.getResult(resultSet, "name", String.class);
        price = SQLUtil.getResult(resultSet, "price", Long.class, 0L);
        isAvailable = SQLUtil.getResult(resultSet, "is_available", Boolean.class);
        discount = SQLUtil.getResult(resultSet, "discount", Integer.class, 0);
        rating = SQLUtil.getResult(resultSet, "rating", Integer.class, -1);
        description = SQLUtil.getResult(resultSet, "description", String.class);
        categoryId = SQLUtil.getResult(resultSet, "category_id", Integer.class, 0);
        categoryName = SQLUtil.getResult(resultSet, "category_name", String.class, "");
        imageId = SQLUtil.getResult(resultSet, "image_id", Long.class);
        imagePath = SQLUtil.getResult(resultSet, "image_path", String.class);
    }
}

package com.soju.model;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.soju.util.SQLUtil;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.sql.ResultSet;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class MenuItem {
    private Integer id;

    @NotBlank(message = "Menu item name is required")
    private String name;

    @Min(value = 0, message = "Price cannot be negative")
    private int price;

    @JsonProperty("isAvailable")
    private boolean isAvailable;
    private int discount;
    private int rating;
    private String description;
    @NotBlank(message = "Category is required")
    private Integer categoryId;
    private String categoryName;
    private Integer imageId;
    private String imagePath;

    public MenuItem(ResultSet resultSet) {
        id = SQLUtil.getResult(resultSet, "id", Integer.class);
        name = SQLUtil.getResult(resultSet, "name", String.class);
        price = SQLUtil.getResult(resultSet, "price", Integer.class, 0);
        isAvailable = SQLUtil.getResult(resultSet, "is_available", Boolean.class, false);
        discount = SQLUtil.getResult(resultSet, "discount", Integer.class, 0);
        rating = SQLUtil.getResult(resultSet, "rating", Integer.class, -1);
        description = SQLUtil.getResult(resultSet, "description", String.class);
        categoryId = SQLUtil.getResult(resultSet, "category_id", Integer.class);
        categoryName = SQLUtil.getResult(resultSet, "category_name", String.class);
        imageId = SQLUtil.getResult(resultSet, "image_id", Integer.class);
        imagePath = SQLUtil.getResult(resultSet, "image_path", String.class);
    }
}

package com.soju.model;

import com.soju.util.SQLUtil;
import jakarta.validation.constraints.NotBlank;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.sql.ResultSet;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class Category {
    private Integer id;
    @NotBlank(message = "Category name is required")
    private String name;
    private String description;

    public Category(ResultSet resultSet) {
        id = SQLUtil.getResult(resultSet, "id", Integer.class);
        name = SQLUtil.getResult(resultSet, "name", String.class);
        description = SQLUtil.getResult(resultSet, "description", String.class);
    }
}

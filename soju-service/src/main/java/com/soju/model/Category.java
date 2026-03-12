package com.soju.model;

import com.soju.util.SQLUtil;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.sql.ResultSet;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class Category {
    private Long id;
    private String name;
    private String description;

    public Category(ResultSet resultSet) {
        id = SQLUtil.getResult(resultSet, "id", Long.class);
        name = SQLUtil.getResult(resultSet, "name", String.class);
        description = SQLUtil.getResult(resultSet, "description", String.class);
    }
}

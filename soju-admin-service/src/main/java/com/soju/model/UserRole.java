package com.soju.model;

import com.soju.util.SQLUtil;
import lombok.Data;

import java.sql.ResultSet;

@Data
public class UserRole {
    private Integer roleId;
    private String roleName;
    private Integer roleLevel;

    public UserRole(ResultSet resultSet) {
        roleId = SQLUtil.getResult(resultSet, "role_id", Integer.class);
        roleName = SQLUtil.getResult(resultSet, "role_name", String.class);
        roleLevel = SQLUtil.getResult(resultSet, "role_level", Integer.class);
    }
}

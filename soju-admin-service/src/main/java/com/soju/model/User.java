package com.soju.model;

import com.fasterxml.jackson.annotation.JsonIgnore;
import com.soju.util.SQLUtil;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.sql.ResultSet;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder(toBuilder = true)
public class User {
    private Long userId;
    private String username;
    private String email;
    private String createdAt;
    private String firstName;
    private String lastName;
    private String phoneNumber;
    private String status;
    private Integer roleId;
    private String roleName;
    @JsonIgnore
    private Integer roleLevel;

    public User(ResultSet resultSet) {
        userId = SQLUtil.getResult(resultSet, "user_id", Long.class);
        username = SQLUtil.getResult(resultSet, "username", String.class);
        email = SQLUtil.getResult(resultSet, "email", String.class);
        createdAt = SQLUtil.getResult(resultSet, "created_at", String.class);
        firstName = SQLUtil.getResult(resultSet, "first_name", String.class);
        lastName = SQLUtil.getResult(resultSet, "last_name", String.class);
        phoneNumber = SQLUtil.getResult(resultSet, "phone_number", String.class);
        status = SQLUtil.getResult(resultSet, "status", String.class);
        roleId = SQLUtil.getResult(resultSet, "role_id", Integer.class);
        roleName = SQLUtil.getResult(resultSet, "role_name", String.class);
        roleLevel = SQLUtil.getResult(resultSet, "role_level", Integer.class);
    }
}

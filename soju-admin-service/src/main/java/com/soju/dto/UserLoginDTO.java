package com.soju.dto;

import com.soju.util.SQLUtil;
import lombok.Data;

import java.sql.ResultSet;

@Data
public class UserLoginDTO {
    private Long userId;
    private String password;
    private String salt;

    public UserLoginDTO(ResultSet resultSet) {
        userId = SQLUtil.getResult(resultSet, "user_id", Long.class);
        password = SQLUtil.getResult(resultSet, "password", String.class);
        salt = SQLUtil.getResult(resultSet, "salt", String.class);
    }
}

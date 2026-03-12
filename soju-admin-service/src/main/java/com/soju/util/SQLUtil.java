package com.soju.util;

import lombok.experimental.UtilityClass;

import java.sql.ResultSet;
import java.sql.SQLException;

@UtilityClass
public class SQLUtil {
    public static <T> T getResult(ResultSet resultSet, String columnName, Class<T> clazz) {
        return getResult(resultSet, columnName, clazz, null);
    }

    public static <T> T getResult(ResultSet resultSet, String columnName, Class<T> clazz, T defaultValue) {
        try {
            var result = resultSet.getObject(columnName, clazz);

            if (result != null) {
                return result;
            }

            return defaultValue;
        } catch (SQLException e) {
            return defaultValue;
        }
    }
}

package com.soju.service;

import com.soju.model.UserSession;
import com.soju.dto.ResetPasswordRequest;
import com.soju.dto.UpdateUserRequest;
import com.soju.exception.AuthException;
import com.soju.exception.BusinessException;
import com.soju.model.User;
import com.soju.model.UserRole;
import com.soju.util.AppScryptPasswordEncoder;
import constant.CommonConstant;
import lombok.RequiredArgsConstructor;
import lombok.extern.java.Log;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.dao.DataAccessException;
import org.springframework.dao.DuplicateKeyException;
import org.springframework.http.HttpStatus;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.core.namedparam.MapSqlParameterSource;
import org.springframework.jdbc.core.namedparam.NamedParameterJdbcTemplate;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Arrays;
import java.util.List;
import java.util.Map;
import java.util.Objects;

@Service
@RequiredArgsConstructor
@Log
public class UserService {
    private final JdbcTemplate jdbc;
    private final NamedParameterJdbcTemplate namedJdbc;
    private final UserSession userSession;

    private static final String SELECT_USER = """
            SELECT ua.user_id,
                   ua.username,
                   ua.email,
                   ua.created_at,
                   ui.first_name,
                   ui.last_name,
                   ui.phone_number,
                   ui.status,
                   ur.role_id,
                   ur.role_name
            FROM user_account ua
            INNER JOIN user_info ui ON ui.user_id = ua.user_id
            INNER JOIN user_role ur ON ur.role_id = ui.role_id
            WHERE ua.user_id = :user_id OR :user_id < 1
            ORDER BY ua.created_at
            """;

    public void updateProfile(Long userId, UpdateUserRequest user) {
        try {
            var params = new MapSqlParameterSource()
                .addValue("userId", userId)
                .addValue("email", user.getEmail())
                .addValue("firstName", user.getFirstName())
                .addValue("lastName", user.getLastName())
                .addValue("phoneNumber", user.getPhoneNumber());

            int rowsAffected = namedJdbc.update(
                "CALL up_updateProfile(:userId, :email, :firstName, :lastName, :phoneNumber, 'SYSTEM')",
                params
            );

            if (rowsAffected == 0) {
                throw new BusinessException(String.format("User not found with id: %s", userId), 404);
            }
        } catch (DuplicateKeyException e) {
            throw new BusinessException(String.format("Email %s already exists", user.getEmail()), HttpStatus.CONFLICT);
        }
    }

    public List<User> getAllUsers() {
        try {
            return namedJdbc.query(SELECT_USER, Map.of("user_id", -1), (rs, i) -> new User(rs));
        } catch (DataAccessException e) {
            log.severe("Failed to fetch users: " + e.getMessage());
            throw new RuntimeException("Failed to fetch users", e);
        }
    }

    public User getUserById(Long userId) {
        var result = namedJdbc.query(SELECT_USER, Map.of("user_id", userId), (rs, i) -> new User(rs));

        if (result.isEmpty()) {
            throw new BusinessException(String.format("User not found with id: %s", userId), 404);
        }

        return result.getFirst();
    }

    public void updateUser(Long userId, UpdateUserRequest user) {
        try {
            var roleName = jdbc.queryForList(
                "SELECT role_name FROM user_info t1 JOIN user_role t2 ON t2.role_id = t1.role_id WHERE t1.user_id = ?",
                String.class,
                userId
            ).stream().findFirst().orElse("");

            if (Objects.equals(roleName, CommonConstant.SUPER_ADMIN)) {
                throw new BusinessException(String.format("Update Super Admin is not allowed: %s", userId), 403);
            }

            var params = new MapSqlParameterSource()
                .addValue("userId", userId)
                .addValue("email", user.getEmail())
                .addValue("firstName", user.getFirstName())
                .addValue("lastName", user.getLastName())
                .addValue("phoneNumber", user.getPhoneNumber())
                .addValue("roleName", user.getRoleName())
                .addValue("status", user.getStatus())
                .addValue("updatedBy", userSession.getProfile().getUsername());

            int rowsAffected = namedJdbc.update(
                "CALL up_updateUser(:userId, :email, :firstName, :lastName, :phoneNumber, :roleName, :status, :updatedBy)",
                params
            );

            if (rowsAffected == 0) {
                throw new BusinessException(String.format("User not found with id: %s", userId), 404);
            }
        } catch (DuplicateKeyException e) {
            throw new BusinessException(String.format("Email %s already exists", user.getEmail()), HttpStatus.CONFLICT);
        }
    }

    @Transactional
    public void deleteUser(Long userId) {
        var roleName = jdbc.queryForList(
            "SELECT role_name FROM user_info t1 JOIN user_role t2 ON t2.role_id = t1.role_id WHERE t1.user_id = ?",
            String.class,
            userId
        ).stream().findFirst().orElse("");

        if (Objects.equals(roleName, CommonConstant.SUPER_ADMIN)) {
            throw new BusinessException(String.format("Delete Super Admin is not allowed: %s", userId), 403);
        }

        int affected1 = jdbc.update("DELETE FROM user_account WHERE user_id = ?", userId);
        int affected2 = jdbc.update("DELETE FROM user_info WHERE user_id = ?", userId);

        if (affected1 == 0 || affected2 == 0) {
            throw new BusinessException(String.format("User not found with id: %s", userId), 404);
        }
    }

    @Cacheable(cacheNames = "user.roleName")
    public List<UserRole> getAllUserRole() {
        return jdbc.query("SELECT role_id, role_name, role_level FROM user_role", (rs, i) -> new UserRole(rs));
    }

    @Cacheable(cacheNames = "user.status")
    public List<String> getUserStatus() {
        String sql = """
            SELECT REPLACE(
                       SUBSTRING(COLUMN_TYPE, 6, LENGTH(COLUMN_TYPE)-6),
                       '''',
                       ''
                   ) AS enum_values
        FROM information_schema.COLUMNS
        WHERE TABLE_NAME = 'user_info'
          AND COLUMN_NAME = 'status'
        """;

        return Arrays.asList(jdbc.queryForList(sql, String.class).stream().findFirst().orElse("").split(","));
    }

    @Transactional
    public void resetPassword(ResetPasswordRequest request) {
        var user = userSession.getProfile();
        var targetUserRoleLevel = jdbc.queryForList("""
            SELECT role_level
            FROM user_account t1
            INNER JOIN user_role t2 ON t1.role_id = t2.role_id
            WHERE t1.username = ?
            """,
            Integer.class,
            request.getUsername()
        ).stream().findFirst().orElse(-1);

        if (user.getRoleLevel() >= targetUserRoleLevel) {
            throw new AuthException("Cannot reset password of this user", 403);
        }

        var scrypt = new AppScryptPasswordEncoder();
        scrypt.encode(request.getPassword());

        int affected = jdbc.update(
            """
                UPDATE user_account t1
                INNER JOIN user_role t2 ON t2.role_id = t1.role_id
                SET t1.password = ?, t1.salt = ?
                WHERE username = ?
                """,
            scrypt.getBase64Password(),
            scrypt.getBase64Salt(),
            request.getUsername()
        );

        if (affected == 0) {
            throw new BusinessException(String.format("User not found with id: %s", request.getUsername()), 404);
        }
    }
}

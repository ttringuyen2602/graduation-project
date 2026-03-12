package com.soju.service;

import com.soju.config.SecurityConfig;
import com.soju.dto.CreateUserRequest;
import com.soju.dto.UserLoginDTO;
import com.soju.dto.UserLoginRequest;
import com.soju.exception.AuthException;
import com.soju.model.TokenPair;
import com.soju.util.AppScryptPasswordEncoder;
import lombok.RequiredArgsConstructor;
import lombok.extern.java.Log;
import org.apache.commons.lang3.StringUtils;
import org.bouncycastle.util.encoders.Base64;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.dao.DataAccessException;
import org.springframework.http.HttpStatus;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.core.namedparam.MapSqlParameterSource;
import org.springframework.jdbc.core.namedparam.NamedParameterJdbcTemplate;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.time.ZoneId;
import java.util.Date;
import java.util.NoSuchElementException;
import java.util.logging.Level;

@Service
@RequiredArgsConstructor
@Log
public class AuthService {
    private final JdbcTemplate jdbc;
    private final NamedParameterJdbcTemplate namedJdbc;
    private final SecurityConfig securityConfig;

    @Value("${application.refresh-token-sec}")
    private Integer rtSecTime;

    public TokenPair signIn(UserLoginRequest userLoginRequest) {
        // Find user by username
        UserLoginDTO user;
        try {
            user = jdbc.query(
                "SELECT user_id, password, salt FROM user_account WHERE username = ?",
                (rs, i) -> new UserLoginDTO(rs),
                userLoginRequest.getUsername()
            ).getFirst();
        } catch (NoSuchElementException e) {
            throw new AuthException(String.format("User %s not found", userLoginRequest.getUsername()), 404);
        } catch (Exception e) {
            log.log(Level.WARNING, "soju-admin-service >> AuthService >> signIn() >> Exception: ", e);
            throw new AuthException("Failed to fetch user", 500);
        }

        // Verify password
        var scrypt = new AppScryptPasswordEncoder();
        scrypt.encode(userLoginRequest.getPassword(), Base64.decode(user.getSalt()));

        if (!scrypt.getBase64Password().equals(user.getPassword())) {
            throw new AuthException("Incorrect password", 401);
        }

        // Generate tokens
        var oneYearLater = Date.from(
            LocalDateTime.now()
                .plusMinutes(rtSecTime)
                .atZone(ZoneId.systemDefault())
                .toInstant()
        );

        String at = securityConfig.createAccessToken(user.getUserId());
        String rt = securityConfig.createRefreshToken(user.getUserId(), oneYearLater);

        return new TokenPair(at, rt);
    }

    public void signUp(CreateUserRequest userDTO, String updatedBy) {
        // Check if user already exists
        var isExistedUser = jdbc.queryForList(
            "SELECT 1 FROM user_account WHERE username = ? OR email = ?",
            Boolean.class,
            userDTO.getUsername(),
            userDTO.getEmail()
        ).stream().findFirst().orElse(false);

        if (isExistedUser) {
            throw new AuthException(String.format("User %s already exists", userDTO.getUsername()), HttpStatus.CONFLICT);
        }

        // Generate password hash and salt
        var scrypt = new AppScryptPasswordEncoder();
        scrypt.encode(userDTO.getPassword());

        var roleName = StringUtils.isBlank(userDTO.getRoleName()) ? "STAFF" : userDTO.getRoleName();
        var status = StringUtils.isBlank(userDTO.getStatus()) ? "ACTIVE" : userDTO.getStatus();

        // Create user
        int rowAffected = namedJdbc.update("""
                CALL up_createUser(
                :username,
                :password,
                :salt,
                :email,
                :firstName,
                :lastName,
                :phoneNumber,
                :status,
                :roleName,
                :updatedBy
                )""",
            new MapSqlParameterSource()
                .addValue("username", userDTO.getUsername())
                .addValue("password", scrypt.getBase64Password())
                .addValue("salt", scrypt.getBase64Salt())
                .addValue("email", userDTO.getEmail())
                .addValue("firstName", userDTO.getFirstName())
                .addValue("lastName", userDTO.getLastName())
                .addValue("phoneNumber", userDTO.getPhoneNumber())
                .addValue("status", status)
                .addValue("roleName", roleName)
                .addValue("updatedBy", updatedBy)
        );

        if (rowAffected == 0) {
            throw new AuthException("Failed to create user", 500);
        }
    }

    public TokenPair refreshToken(String rt) {
        try {
            var claims = securityConfig.verifyRefreshToken(rt);
            long userId = Long.parseLong(claims.getSubject());

            var isTokenExisted = jdbc.queryForList(
                "SELECT 1 FROM refresh_token WHERE id = ?",
                Boolean.class,
                claims.getId()
            ).stream().findFirst().orElse(false);

            if (!isTokenExisted) {
                throw new AuthException("Invalid refresh token", 401);
            }

            var newAT = securityConfig.createAccessToken(userId);
            var newRT = securityConfig.createRefreshToken(userId, claims.getExpiration());
            return new TokenPair(newAT, newRT);
        } catch (DataAccessException e) {
            throw new RuntimeException("Failed to refresh token", e);
        }
    }
}

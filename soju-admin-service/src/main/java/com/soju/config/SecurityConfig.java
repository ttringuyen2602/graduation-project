package com.soju.config;

import com.soju.exception.AuthException;
import io.jsonwebtoken.Claims;
import io.jsonwebtoken.ExpiredJwtException;
import io.jsonwebtoken.Jwts;
import jakarta.annotation.PostConstruct;
import lombok.RequiredArgsConstructor;
import lombok.extern.java.Log;
import org.apache.commons.lang3.StringUtils;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Component;

import javax.crypto.SecretKey;
import javax.crypto.spec.SecretKeySpec;
import java.time.LocalDateTime;
import java.time.ZoneId;
import java.util.Base64;
import java.util.Date;
import java.util.UUID;
import java.util.logging.Level;

@Component
@Log
@RequiredArgsConstructor
public class SecurityConfig {
    @Value("${application.jwt-secret}")
    private String secretKeyStr;
    private SecretKey secretKey;
    @Value("${application.access-token-sec}")
    Integer atSecTime;
    final JdbcTemplate jdbc;

    @PostConstruct
    public void init() {
        secretKey = new SecretKeySpec(Base64.getDecoder().decode(secretKeyStr), "HmacSHA256");
    }

    public Claims verifyAccessToken(String token) {
        if (StringUtils.isBlank(token)) {
            throw new AuthException("Invalid access token", 401);
        }

        try {
            var decodedToken = Jwts.parser()
                .verifyWith(secretKey)
                .build()
                .parseSignedClaims(token);
            return decodedToken.getPayload();

        } catch (ExpiredJwtException e) {
            throw new AuthException("Token was expired", 401);
        } catch (Exception e) {
            log.log(Level.WARNING, "soju-admin-service >> SecurityConfig >> verifyAccessToken() >> Exception: ", e);
            throw new AuthException(e.getMessage(), 401);
        }
    }

    public String createAccessToken(long userId) {
        var now = Date.from(LocalDateTime.now().atZone(ZoneId.systemDefault()).toInstant());
        var fifteenMinsLater = Date.from(LocalDateTime.now().plusMinutes(atSecTime).atZone(ZoneId.systemDefault()).toInstant());

        return Jwts.builder()
            .subject(String.valueOf(userId))
            .issuedAt(now)
            .expiration(fifteenMinsLater)
            .signWith(secretKey)
            .compact();
    }

    public Claims verifyRefreshToken(String token) {
        try {
            var decodedToken = Jwts.parser()
                .verifyWith(secretKey)
                .build()
                .parseSignedClaims(token);
            return decodedToken.getPayload();

        } catch (ExpiredJwtException e) {
            throw new AuthException("Token was expired", 401);
        } catch (Exception e) {
            log.log(Level.WARNING, "soju-admin-service >> SecurityConfig >> verifyRefreshToken() >> Exception: ", e);
            throw new AuthException(e.getMessage(), 401);
        }
    }

    public String createRefreshToken(long userId, Date expired) {
        var now = Date.from(LocalDateTime.now().atZone(ZoneId.systemDefault()).toInstant());
        var uuid = UUID.randomUUID().toString();
        var token = Jwts.builder()
            .subject(String.valueOf(userId))
            .id(uuid)
            .issuedAt(now)
            .expiration(expired)
            .signWith(secretKey)
            .compact();

        jdbc.update(
            "INSERT INTO refresh_token (id, user_id, token, iat, exp, updated_by) VALUES (?, ?, ?, ?, ?, ?)",
            uuid,
            userId,
            token,
            now,
            expired,
            "SYSTEM"
        );

        return token;
    }
}

package com.soju.config;

import com.soju.exception.AuthException;
import io.jsonwebtoken.Claims;
import io.jsonwebtoken.ExpiredJwtException;
import io.jsonwebtoken.Jwts;
import jakarta.annotation.PostConstruct;
import lombok.RequiredArgsConstructor;
import lombok.extern.java.Log;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;

import javax.crypto.SecretKey;
import javax.crypto.spec.SecretKeySpec;
import java.time.LocalDateTime;
import java.time.ZoneId;
import java.util.Base64;
import java.util.Date;
import java.util.Map;

@Component
@Log
@RequiredArgsConstructor
public class SecurityConfig {
    @Value("${application.jwt-secret}")
    private String secretKeyStr;
    private SecretKey secretKey;
    @Value("${application.access-token-sec}")
    Integer atSecTime;

    @PostConstruct
    public void init() {
        secretKey = new SecretKeySpec(Base64.getDecoder().decode(secretKeyStr), "HmacSHA256");
    }

    public Claims verifyAccessToken(String webToken) {
        if (webToken == null || !webToken.startsWith("Bearer ")) {
            throw new AuthException("Invalid token in request!", 401);
        }
        String token = webToken.replace("Bearer ", "");

        try {
            var decodedToken = Jwts.parser()
                .verifyWith(secretKey)
                .build()
                .parseSignedClaims(token);
            return decodedToken.getPayload();

        } catch (ExpiredJwtException e) {
            throw new AuthException("Token was expired!", 401);
        }
    }

    public String createAccessToken(String subject, Map<String, Object> otherClaims) {
        var now = Date.from(LocalDateTime.now().atZone(ZoneId.systemDefault()).toInstant());
        var date = Date.from(LocalDateTime.now().plusMinutes(atSecTime).atZone(ZoneId.systemDefault()).toInstant());


        return Jwts.builder()
            .subject(subject)
            .claims(otherClaims)
            .issuedAt(now)
            .expiration(date)
            .signWith(secretKey)
            .compact();
    }
}

package com.soju.model;

import lombok.Getter;
import lombok.RequiredArgsConstructor;
import lombok.extern.java.Log;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Component;
import org.springframework.web.context.annotation.RequestScope;

import java.util.logging.Level;

@Component
@RequestScope
@RequiredArgsConstructor
@Log
public class UserSession {
    @Getter
    private Long userId;
    private User user;

    final JdbcTemplate jdbc;

    public void setUserId(Long userId) {
        if (this.userId != null) {
            return;
        }

        this.userId = userId;
    }

    public User getProfile() {
        if (user != null) {
            return user;
        }

        try {
            user = jdbc.query("""
                    SELECT t1.user_id,
                           t1.username,
                           t1.email,
                           t1.created_at,
                           t2.first_name,
                           t2.last_name,
                           t2.phone_number,
                           t2.status,
                           t3.role_id,
                           t3.role_name,
                           t3.role_level
                    FROM user_account t1
                    INNER JOIN user_info t2 ON t1.user_id = t2.user_id
                    INNER JOIN user_role t3 ON t3.role_id = t2.role_id
                    WHERE t1.user_id = ?""",
                (rs, i) -> new User(rs),
                userId
            ).getFirst();

            return user;
        } catch (Exception e) {
            log.log(Level.WARNING, "soju-admin-service >> UserService >> getProfile() >> Exception: ", e);
            return null;
        }
    }
}

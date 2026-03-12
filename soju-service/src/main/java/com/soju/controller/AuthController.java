package com.soju.controller;

import com.soju.config.SecurityConfig;
import com.soju.util.SQLUtil;
import jakarta.servlet.http.HttpServletResponse;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.RequiredArgsConstructor;
import org.apache.commons.lang3.StringUtils;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.io.IOException;
import java.sql.ResultSet;
import java.util.Map;

@RestController
@RequestMapping("/auth")
@RequiredArgsConstructor
public class AuthController {
    final SecurityConfig securityConfig;
    final JdbcTemplate jdbc;

    @GetMapping("/qr-entry/{tableMapId}")
    public void qrEntry(@PathVariable String tableMapId, HttpServletResponse response) throws IOException {
        var session = jdbc.query(
            "CALL up_qrEntry(?)",
            (rs, i) -> new TableSession(rs),
            tableMapId
        ).stream().findFirst().orElse(new TableSession());

        if (StringUtils.isBlank(tableMapId) || session.getTableCode().isEmpty()) {
            response.sendError(404);
            return;
        }

        Map<String, Object> claims = Map.of("tableCode", session.getTableCode());
        var token = securityConfig.createAccessToken(session.getSessionId().toString(), claims);

        response.setContentType("text/html;charset=UTF-8");
        response.getWriter().write("""
            <html>
              <script>
                localStorage.setItem('access_token', '%s');
                location.href = '/menu';
              </script>
            </html>
            """.formatted(token));
    }

    @Data
    @NoArgsConstructor
    static class TableSession {
        private Long sessionId;
        private String tableCode;

        public TableSession(ResultSet rs) {
            sessionId = SQLUtil.getResult(rs, "session_id", Long.class);
            tableCode = SQLUtil.getResult(rs, "table_code", String.class);
        }
    }
}

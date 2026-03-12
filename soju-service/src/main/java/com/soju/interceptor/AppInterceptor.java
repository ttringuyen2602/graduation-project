package com.soju.interceptor;

import com.soju.config.SecurityConfig;
import com.soju.model.GuestSession;
import jakarta.annotation.Nullable;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.HandlerInterceptor;
import org.springframework.web.servlet.handler.MappedInterceptor;

@Configuration
@RequiredArgsConstructor
public class AppInterceptor implements HandlerInterceptor {
    final SecurityConfig securityConfig;
    final GuestSession session;

    @Bean
    public MappedInterceptor launchAppInterceptor() {
        String[] pattern = {"/orders/**"};
        return new MappedInterceptor(pattern, this);
    }

    @Override
    public boolean preHandle(HttpServletRequest request, @Nullable HttpServletResponse response, @Nullable Object handler) {
        var claims = securityConfig.verifyAccessToken(request.getHeader("Authorization"));
        session.setSessionId(Long.parseLong(claims.getSubject()));
        session.setTableCode(claims.get("tableCode").toString());
        return true;
    }
}

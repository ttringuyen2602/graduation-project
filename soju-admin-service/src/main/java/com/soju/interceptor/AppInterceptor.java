package com.soju.interceptor;

import com.soju.config.SecurityConfig;
import com.soju.model.UserSession;
import com.soju.service.SystemConfigService;
import constant.SystemConfigConstant;
import jakarta.annotation.Nullable;
import jakarta.servlet.http.Cookie;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.util.AntPathMatcher;
import org.springframework.web.servlet.HandlerInterceptor;
import org.springframework.web.servlet.handler.MappedInterceptor;

import java.util.Arrays;
import java.util.List;
import java.util.Optional;

@Configuration
@RequiredArgsConstructor
public class AppInterceptor implements HandlerInterceptor {
    final SecurityConfig securityConfig;
    final SystemConfigService systemConfigService;
    final UserSession userSession;

    final List<String> excludePattern = List.of("/test/**", "/crawl/**", "/debug/**");
    final AntPathMatcher pathMatcher = new AntPathMatcher();

    @Bean
    public MappedInterceptor launchAppInterceptor() {
        String[] include = {"/**"};
        String[] exclude = {"/auth/**", "/resources/**", "/internal/**"};
        return new MappedInterceptor(include, exclude, this);
    }

    @Override
    public boolean preHandle(HttpServletRequest request, @Nullable HttpServletResponse response, @Nullable Object handler) {
        var whitelistIp = Arrays.stream(systemConfigService.getConfig(SystemConfigConstant.WHITELIST_IP).split(",")).toList();
        boolean isInternalEndpoint = excludePattern.stream().anyMatch(pt -> pathMatcher.match(pt, request.getServletPath()));
        boolean isInternalIP = whitelistIp.contains(request.getRemoteAddr()) ||
            whitelistIp.contains(request.getHeader("X-Forwarded-For"));
        if (isInternalEndpoint && isInternalIP) {
            return true;
        }

        String token = Optional.ofNullable(request.getCookies())
            .stream()
            .flatMap(Arrays::stream)
            .filter(c -> "access_token".equals(c.getName()))
            .map(Cookie::getValue)
            .findFirst()
            .orElse(null);
        var claims = securityConfig.verifyAccessToken(token);
        userSession.setUserId(Long.valueOf(claims.getSubject()));

        return true;
    }
}

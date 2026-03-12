package com.soju.aspect;

import com.soju.annotation.Authorization;
import com.soju.model.UserSession;
import com.soju.exception.AuthException;
import com.soju.model.UserRole;
import com.soju.service.UserService;
import lombok.RequiredArgsConstructor;
import org.aspectj.lang.JoinPoint;
import org.aspectj.lang.annotation.Aspect;
import org.aspectj.lang.annotation.Before;
import org.springframework.stereotype.Component;

@Aspect
@Component
@RequiredArgsConstructor
public class AuthorizationAspect {
    private final UserSession userSession;
    private final UserService userService;

    @Before("@annotation(authorization)")
    void authorize(JoinPoint joinPoint, Authorization authorization) {
        var roles = userService.getAllUserRole();
        var accessLevel = roles.stream().filter(r -> r.getRoleName().equals(authorization.role().name()))
            .findFirst()
            .map(UserRole::getRoleLevel)
            .orElse(0);

        if (userSession.getProfile().getRoleLevel() > accessLevel) {
            throw new AuthException("Resource is not allowed", 403);
        }
    }
}

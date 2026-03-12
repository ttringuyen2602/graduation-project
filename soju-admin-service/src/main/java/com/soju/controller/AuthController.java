package com.soju.controller;

import com.soju.dto.CreateUserRequest;
import com.soju.dto.UserLoginRequest;
import com.soju.model.ApiResponse;
import com.soju.model.TokenPair;
import com.soju.service.AuthService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/auth")
@RequiredArgsConstructor
public class AuthController {
    private final AuthService authService;

    @PostMapping("/sign-in")
    public ApiResponse signIn(@Valid @RequestBody UserLoginRequest userLoginRequest) {
        TokenPair tokens = authService.signIn(userLoginRequest);
        return new ApiResponse(true, "Logged in successfully!", tokens);
    }

    @PostMapping("/sign-up")
    public ApiResponse signUp(@Valid @RequestBody CreateUserRequest userDTO) {
        userDTO.setRoleName("STAFF");
        authService.signUp(userDTO, "SYSTEM");
        return new ApiResponse(true, "Account has been successfully registered!", "");
    }

    @PostMapping("/refresh-token")
    public ApiResponse refreshToken(@RequestBody String rt) {
        TokenPair tokens = authService.refreshToken(rt);
        return new ApiResponse(true, "Token refreshed successfully", tokens);
    }
}

package com.soju.controller;

import com.soju.annotation.Authorization;
import com.soju.model.UserSession;
import com.soju.dto.CreateUserRequest;
import com.soju.dto.ResetPasswordRequest;
import com.soju.dto.UpdateUserRequest;
import com.soju.enums.RoleEnum;
import com.soju.model.ApiResponse;
import com.soju.model.User;
import com.soju.model.UserRole;
import com.soju.service.AuthService;
import com.soju.service.UserService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/users")
@RequiredArgsConstructor
public class UserController {
    private final UserService userService;
    private final UserSession userSession;
    private final AuthService authService;

    @GetMapping("/profile")
    public ApiResponse getProfile() {
        User profile = userSession.getProfile();
        return new ApiResponse(true, "Success", profile);
    }

    @PutMapping("/profile")
    public ApiResponse updateProfile(@RequestBody UpdateUserRequest userDTO) {
        userService.updateProfile(userSession.getUserId(), userDTO);
        return new ApiResponse(true, "Profile updated successfully", "");
    }

    @GetMapping
    @Authorization(role = RoleEnum.ADMIN)
    public ApiResponse getAllUsers() {
        List<User> users = userService.getAllUsers();
        return new ApiResponse(true, "Success", users);
    }

    @GetMapping("/{userId}")
    @Authorization(role = RoleEnum.ADMIN)
    public ApiResponse getUserById(@PathVariable Long userId) {
        User user = userService.getUserById(userId);
        return new ApiResponse(true, "Success", user);
    }

    @PostMapping
    @Authorization(role = RoleEnum.SUPER_ADMIN)
    public ApiResponse createNewUser(@Valid @RequestBody CreateUserRequest userDTO) {
        authService.signUp(userDTO, userSession.getProfile().getUsername());
        return new ApiResponse(true, "Account has been successfully registered!", "");
    }

    @PutMapping("/{userId}")
    @Authorization(role = RoleEnum.SUPER_ADMIN)
    public ApiResponse updateUser(@PathVariable Long userId, @RequestBody UpdateUserRequest userDTO) {
        userService.updateUser(userId, userDTO);
        return new ApiResponse(true, "User updated successfully", "");
    }

    @DeleteMapping("/{userId}")
    @Authorization(role = RoleEnum.SUPER_ADMIN)
    public ApiResponse deleteUser(@PathVariable Long userId) {
        userService.deleteUser(userId);
        return new ApiResponse(true, "User deleted successfully", "");
    }

    @GetMapping("/roles")
    public ApiResponse getAllRoles() {
        return new ApiResponse(true, "", userService.getAllUserRole().stream().map(UserRole::getRoleName));
    }

    @GetMapping("/statuses")
    public ApiResponse getUserStatus() {
        return new ApiResponse(true, "", userService.getUserStatus());
    }

    @PutMapping("/reset-password")
    @Authorization(role = RoleEnum.ADMIN)
    public ApiResponse resetPassword(@Valid @RequestBody ResetPasswordRequest request) {
        userService.resetPassword(request);
        return new ApiResponse(true, "Reset password successfully!", "");
    }
}

package com.soju.dto;

import com.soju.annotation.PasswordMatches;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
@PasswordMatches
public class CreateUserRequest {
    @NotBlank(message = "Username is required")
    @Size(min = 8, max = 24, message = "Username must be between 8 and 24 characters")
    private String username;

    @NotBlank(message = "Password is required")
    @Size(min = 8, max = 24, message = "Password must be between 8 and 24 characters")
    private String password;

    @NotBlank(message = "Confirm password is required")
    private String confirmPassword;
    private String email;
    private String firstName;
    private String lastName;
    private String phoneNumber;
    @NotBlank(message = "roleName is required")
    private String roleName;
    private String status;
}

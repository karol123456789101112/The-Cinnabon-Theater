package org.example.Dto;

import jakarta.validation.constraints.*;

public record AppUserDto(

        @NotBlank
        @Pattern(
                regexp = "^[A-Z][a-zA-Z-]{0,19}$",
                message = "First name must start with a capital letter and contain only letters or hyphen (max 20 characters)"
        )
        String firstName,

        @NotBlank
        @Pattern(
                regexp = "^[A-Z][a-zA-Z-]{0,39}$",
                message = "Last name must start with a capital letter and contain only letters or hyphen (max 40 characters)"
        )
        String lastName,

        @NotBlank
        @Email(message = "Invalid email format")
        String email,

        @NotBlank
        @Pattern(
                regexp = "^\\d{9}$",
                message = "Telephone must contain exactly 9 digits"
        )
        String telephone,

        @NotBlank
        @Size(min = 8, max = 30)
        @Pattern(
                regexp = "^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)(?=.*[^A-Za-z\\d]).{8,30}$",
                message = "Password must contain upper, lower, digit and special character and be beetwen 8 and 30 characters long"
        )
        String password,

        @NotBlank
        String confirmPassword,

        @NotBlank
        String recaptchaToken
) {}

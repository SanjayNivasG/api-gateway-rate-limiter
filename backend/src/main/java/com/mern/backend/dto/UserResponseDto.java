package com.mern.backend.dto;

public class UserResponseDto {

    private final String message;

    public UserResponseDto(String message) {
        this.message = message;
    }

    public String getMessage() {
        return message;
    }
}

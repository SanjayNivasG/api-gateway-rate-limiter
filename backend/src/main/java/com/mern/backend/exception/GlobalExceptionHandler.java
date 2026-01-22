package com.mern.backend.exception;

import com.mern.backend.dto.UserResponseDto;
import org.springframework.http.ResponseEntity;
import org.springframework.http.converter.HttpMessageNotReadableException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

@RestControllerAdvice
public class GlobalExceptionHandler {

    @ExceptionHandler(HttpMessageNotReadableException.class)
    public ResponseEntity<UserResponseDto> handleHttpMessageNotReadable(HttpMessageNotReadableException ex) {
        UserResponseDto body = new UserResponseDto("Required request body is missing or unreadable");
        return ResponseEntity.badRequest().body(body);
    }

    @ExceptionHandler(Exception.class)
    public ResponseEntity<UserResponseDto> handleGenericException(Exception ex) {
        // In a real generic exception we might not want to expose the full message to
        // the client for security reasons
        // But for dev/simplicity we'll log it and return a generic error.
        return ResponseEntity.status(500).body(new UserResponseDto("An unexpected error occurred: " + ex.getMessage()));
    }

}

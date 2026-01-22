package com.mern.backend.controller;

import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import com.mern.backend.dto.UserRequestDto;
import com.mern.backend.dto.UserResponseDto;
import com.mern.backend.service.UserService;

@RestController
public class UserController {

    private final UserService userService;

    public UserController(UserService userService) {
        this.userService = userService;
    }

    @PostMapping("/auth/register")
    public UserResponseDto register(@RequestBody UserRequestDto request) {
        return userService.registerUser(request);
    }

}

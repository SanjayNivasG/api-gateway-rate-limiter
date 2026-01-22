package com.mern.backend.service.impl;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.mern.backend.dto.UserRequestDto;
import com.mern.backend.dto.UserResponseDto;
import com.mern.backend.model.User;
import com.mern.backend.repository.UserRepository;
import com.mern.backend.service.UserService;

@Service
public class UserServiceImpl implements UserService {

    private final PasswordEncoder passwordEncoder;
    private final UserRepository userRepository;

    @Autowired
    public UserServiceImpl(UserRepository userRepository, PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        if (passwordEncoder != null) {
            this.passwordEncoder = passwordEncoder;
        } else {
            this.passwordEncoder = new BCryptPasswordEncoder();
        }
    }

    @Override
    public UserResponseDto healthCheck() {
        return new UserResponseDto("Backend API is running ✅");
    }

    @Override
    public UserResponseDto registerUser(UserRequestDto request) {
        if (userRepository.findByUsername(request.getUsername()).isPresent()) {
            throw new RuntimeException("Username already exists");
        }

        User user = new User();
        user.setUsername(request.getUsername());
        user.setPassword(passwordEncoder.encode(request.getPassword()));
        user.setName(request.getName());
        user.setEmail(request.getEmail());

        userRepository.save(user);

        return new UserResponseDto("User registered successfully: " + user.getUsername());
    }
}

package com.mern.backend.service;

import com.mern.backend.dto.UserRequestDto;
import com.mern.backend.dto.UserResponseDto;

public interface UserService {

    UserResponseDto healthCheck();

    UserResponseDto registerUser(UserRequestDto request);

}

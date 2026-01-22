package com.mern.backend.controller;

import com.mern.backend.model.ApiKey;
import com.mern.backend.model.User;
import com.mern.backend.repository.UserRepository;
import com.mern.backend.service.ApiKeyService;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/keys")
public class ApiKeyController {

    private final ApiKeyService apiKeyService;
    private final UserRepository userRepository;

    public ApiKeyController(ApiKeyService apiKeyService, UserRepository userRepository) {
        this.apiKeyService = apiKeyService;
        this.userRepository = userRepository;
    }

    private User getAuthenticatedUser() {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        String username = auth.getName();
        return userRepository.findByUsername(username)
                .orElseThrow(() -> new UsernameNotFoundException("User not found"));
    }

    @PostMapping("/generate")
    public ApiKey generateKey() {
        User user = getAuthenticatedUser();
        return apiKeyService.generateKey(user);
    }

    @GetMapping
    public List<ApiKey> getKeys() {
        User user = getAuthenticatedUser();
        return apiKeyService.getUserKeys(user);
    }

    @DeleteMapping("/{key}")
    public void revokeKey(@PathVariable String key) {
        User user = getAuthenticatedUser();
        apiKeyService.revokeKey(key, user);
    }
}

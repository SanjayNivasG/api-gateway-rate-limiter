package com.mern.backend.service;

import com.mern.backend.model.ApiKey;
import com.mern.backend.model.User;
import com.mern.backend.repository.ApiKeyRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Service
public class ApiKeyService {

    private final ApiKeyRepository apiKeyRepository;

    public ApiKeyService(ApiKeyRepository apiKeyRepository) {
        this.apiKeyRepository = apiKeyRepository;
    }

    public ApiKey generateKey(User user) {
        // Generate a random key (sk_live_...)
        String key = "sk_live_" + UUID.randomUUID().toString().replace("-", "");
        ApiKey apiKey = new ApiKey(key, user);
        return apiKeyRepository.save(apiKey);
    }

    public List<ApiKey> getUserKeys(User user) {
        return apiKeyRepository.findByUser(user);
    }

    public void revokeKey(String key, User user) {
        Optional<ApiKey> apiKeyOpt = apiKeyRepository.findByKey(key);
        if (apiKeyOpt.isPresent()) {
            ApiKey apiKey = apiKeyOpt.get();
            // Ensure user owns the key
            if (apiKey.getUser().getId().equals(user.getId())) {
                apiKey.setActive(false);
                apiKeyRepository.save(apiKey);
            } else {
                throw new RuntimeException("Unauthorized to revoke this key");
            }
        }
    }

    public Optional<ApiKey> validateKey(String key) {
        return apiKeyRepository.findByKey(key)
                .filter(ApiKey::isActive);
    }
}

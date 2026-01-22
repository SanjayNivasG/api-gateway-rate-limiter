package com.mern.backend.service;

import io.github.bucket4j.Bandwidth;
import io.github.bucket4j.Bucket;
import io.github.bucket4j.Refill;
import org.springframework.stereotype.Service;

import java.time.Duration;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

@Service
public class RateLimitingService {

    private final Map<String, Bucket> buckets = new ConcurrentHashMap<>();

    public Bucket resolveBucket(String key, boolean isApiKey) {
        return buckets.computeIfAbsent(key, k -> createNewBucket(isApiKey));
    }

    private Bucket createNewBucket(boolean isApiKey) {
        Bandwidth limit;
        if (isApiKey) {
            // API Key: 100 requests per minute
            limit = Bandwidth.classic(100, Refill.greedy(100, Duration.ofMinutes(1)));
        } else {
            // IP: 20 requests per minute
            limit = Bandwidth.classic(20, Refill.greedy(20, Duration.ofMinutes(1)));
        }
        return Bucket.builder()
                .addLimit(limit)
                .build();
    }
}

package com.mern.backend.interceptor;

import com.mern.backend.service.RateLimitingService;
import io.github.bucket4j.Bucket;
import io.github.bucket4j.ConsumptionProbe;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.stereotype.Component;
import org.springframework.web.servlet.HandlerInterceptor;

@Component
public class RateLimitInterceptor implements HandlerInterceptor {

    private final RateLimitingService rateLimitingService;
    private final com.mern.backend.service.ApiKeyService apiKeyService;

    public RateLimitInterceptor(RateLimitingService rateLimitingService,
            com.mern.backend.service.ApiKeyService apiKeyService) {
        this.rateLimitingService = rateLimitingService;
        this.apiKeyService = apiKeyService;
    }

    @Override
    public boolean preHandle(HttpServletRequest request, HttpServletResponse response, Object handler)
            throws Exception {

        String apiKey = request.getHeader("X-API-KEY");
        Bucket tokenBucket;

        if (apiKey != null && !apiKey.isEmpty()) {
            if (apiKeyService.validateKey(apiKey).isPresent()) {
                tokenBucket = rateLimitingService.resolveBucket("apikey:" + apiKey, true);
            } else {
                response.setStatus(403);
                response.getWriter().write("Invalid API Key");
                return false;
            }
        } else {
            String clientIp = request.getRemoteAddr();
            tokenBucket = rateLimitingService.resolveBucket("ip:" + clientIp, false);
        }

        ConsumptionProbe probe = tokenBucket.tryConsumeAndReturnRemaining(1);

        if (probe.isConsumed()) {
            response.addHeader("X-Rate-Limit-Remaining", String.valueOf(probe.getRemainingTokens()));
            return true;
        } else {
            long waitForRefill = probe.getNanosToWaitForRefill() / 1_000_000_000;
            response.addHeader("X-Rate-Limit-Retry-After-Seconds", String.valueOf(waitForRefill));
            response.setStatus(429); // Too Many Requests
            response.getWriter().write("Too many requests. Please try again in " + waitForRefill + " seconds.");
            return false;
        }
    }
}
